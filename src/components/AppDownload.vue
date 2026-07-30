<template>
  <view class="download-shortcut-container">
    <view class="download-store-container">
      <a class="store-link" :href="appStoreUrl" target="_blank">
        <image
          class="store-badge"
          :src="currentLocale === 'zh' ? '/static/images/download_appstore_zh.png' : '/static/images/download_appstore_en.png'"
          mode="aspectFit"
        />
      </a>
      <a class="store-link" :href="googlePlayUrl" target="_blank">
        <image
          class="store-badge"
          :src="currentLocale === 'zh' ? '/static/images/download_googleplay_zh.png' : '/static/images/download_googleplay_en.png'"
          mode="aspectFit"
        />
      </a>
      <a class="store-link" :href="apkUrl" @click.prevent="handleApkDownload">
        <image
          class="store-badge"
          :src="currentLocale === 'zh' ? '/static/images/download_apk_zh.png' : '/static/images/download_apk_en.png'"
          mode="aspectFit"
        />
      </a>
    </view>
    <view class="flex">
      <view id="qrCode">
        <image class="qr-bg" :src="qrDataUrl" mode="aspectFit" v-if="qrDataUrl" />
        <image class="qr-app-icon" src="/static/images/app_icon.png" mode="aspectFit" />
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import QRCode from 'qrcode'

const { locale } = useI18n()
const currentLocale = computed(() => locale.value)
const qrDataUrl = ref('')

const appStoreUrl = 'https://apps.apple.com/hk/app/prumobile/id435695045'
const googlePlayUrl = 'https://play.google.com/store/apps/details?id=com.prudential.prumobile&hl=zh_HK'
const apkUrl = '#'

function handleApkDownload() {
  uni.showToast({
    title: currentLocale.value === 'zh' ? 'APK 下載連結' : 'APK Download Link',
    icon: 'none',
  })
}

onMounted(async () => {
  try {
    const url = `https://www.epolicyservices.prudential.com.hk/sesv/member/appDownloadShortcuts/?locale=${currentLocale.value === 'zh' ? 'zh' : 'en'}`
    qrDataUrl.value = await QRCode.toDataURL(url, {
      width: 150,
      margin: 0,
      color: {
        dark: '#000000',
        light: '#ffffff',
      },
    })
  } catch (err) {
    console.error('QR generation failed:', err)
  }
})
</script>

<style lang="scss" scoped>
.download-shortcut-container {
  padding-top: 20px;
  display: flex;
  flex-direction: row;
  gap: 40px;
  justify-content: center;
  margin: auto;
}

.download-store-container {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.store-link {
  cursor: pointer;
  display: block;
  text-decoration: none;

  &:hover {
    opacity: 0.85;
  }
}

.store-badge {
  width: 151px;
  height: 45px;
  display: block;
}

.flex {
  display: flex;
  align-items: center;
}

#qrCode {
  width: 150px;
  height: 150px;
  position: relative;
  display: block;
}

.qr-bg {
  width: 100%;
  height: 100%;
  display: block;
}

.qr-app-icon {
  width: 40px;
  height: 40px;
  border-radius: 10px;
  position: absolute;
  top: 55px;
  left: 55px;
  z-index: 100;
  display: block;
}
</style>
