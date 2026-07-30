import { createSSRApp } from "vue";
import { createI18n } from "vue-i18n";
import App from "./App.vue";
import zh from "./locales/zh.json";
import en from "./locales/en.json";

const i18n = createI18n({
  legacy: false,
  locale: "zh",
  fallbackLocale: "en",
  messages: {
    zh,
    en,
  },
});

export function createApp() {
  const app = createSSRApp(App);
  app.use(i18n);
  return {
    app,
  };
}
