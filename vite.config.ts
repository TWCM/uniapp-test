import { defineConfig } from "vite";
import uni from "@dcloudio/vite-plugin-uni";
import basicSsl from '@vitejs/plugin-basic-ssl'
import { gunzipSync, brotliDecompressSync, inflateSync } from 'node:zlib'

const ORIGIN = 'https://www.prudential.com.hk'
// 頁面 URL，作為解析相對路徑的基準
const PAGE_URL = `${ORIGIN}/scws/member`

/** 把資源 URL 改寫為指向原始站點的絕對 URL */
function toAbsoluteUrl(url: string): string {
  const t = url.trim()
  if (!t) return url
  if (t.startsWith('//')) return 'https:' + t // 協議相對
  if (t.startsWith('/')) return ORIGIN + t // 根相對 -> 原始站點
  if (/^[a-z][a-z0-9+.-]*:/i.test(t) || t.startsWith('#')) return url // 已是絕對/data:/錨點
  return new URL(t, PAGE_URL).href // 普通相對路徑 -> 原始站點
}

/** 改寫 HTML 中所有資源引用（script/link/img/srcset/url() 等） */
function rewriteHtml(html: string): string {
  const ATTRS = 'src|href|srcset|action|poster|data-src|data-href'
  return html
    .replace(
      new RegExp(`(${ATTRS})=("[^"]*"|'[^']*')`, 'gi'),
      (match, attr, quoted) => {
        const quote = quoted[0]
        let value = quoted.slice(1, -1)
        if (attr.toLowerCase() === 'srcset') {
          value = value
            .split(',')
            .map((c) => {
              const [u, ...rest] = c.trim().split(/\s+/)
              return [toAbsoluteUrl(u), ...rest].join(' ')
            })
            .join(', ')
        } else {
          value = toAbsoluteUrl(value)
        }
        return `${attr}=${quote}${value}${quote}`
      }
    )
    .replace(/url\(\s*(["']?)(.*?)\1\s*\)/gi, (m, q, u) => `url(${q}${toAbsoluteUrl(u)}${q})`)
}

// https://vitejs.dev/config/
export default defineConfig({
  server: {
    host: '0.0.0.0',
    https: true,
    proxy: {
      // 💡 將 /login/ext 請求代理到保誠官網
      '/login/ext': {
        target: 'https://www.prudential.com.hk/scws/member',
        changeOrigin: true,
        // 自行接管響應，才能在返回前改寫 HTML（否則 http-proxy 會自動 pipe，導致重複寫入）
        selfHandleResponse: true,
        rewrite: (path) => path.replace(/^\/login\/ext/, ''),
        configure: (proxy) => {
          proxy.on('proxyRes', (proxyRes, _req, res) => {
            const chunks: Buffer[] = []
            proxyRes.on('data', (c: Buffer) => chunks.push(c))
            proxyRes.on('end', () => {
              let buf = Buffer.concat(chunks)

              const encoding = (proxyRes.headers['content-encoding'] || '').toLowerCase()
              if (encoding === 'gzip') buf = gunzipSync(buf)
              else if (encoding === 'br') buf = brotliDecompressSync(buf)
              else if (encoding === 'deflate') buf = inflateSync(buf)

              let body = buf.toString('utf8')
              if ((proxyRes.headers['content-type'] || '').includes('text/html')) {
                body = rewriteHtml(body)
              }

              const headers: Record<string, string | string[] | undefined> = { ...proxyRes.headers }
              delete headers['content-encoding']
              delete headers['content-length']
              delete headers['transfer-encoding']
              delete headers['connection']
              delete headers['keep-alive']
              delete headers['upgrade']
              delete headers['content-security-policy']
              delete headers['content-security-policy-report-only']
              delete headers['x-frame-options']
              headers['content-length'] = String(Buffer.byteLength(body))

              res.writeHead(proxyRes.statusCode || 200, headers)
              res.end(body)
            })
          })
        },
      },
    },
  },
  plugins: [uni(), basicSsl({
    /** name of certification */
    name: 'test',
    /** custom trust domains */
    domains: ['uniapp.prudential.com'],
    /** optional, days before certificate expires */
    ttlDays: 30,
  })],
});
