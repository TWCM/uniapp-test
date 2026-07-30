<template>
  <view class="site-header">
    <!-- Navigation -->
    <view class="nav-container">
      <nav class="navbar">
        <view class="nav-title">
          <a href="/sesv/member">
            <image class="logo" src="/static/images/my-prudential.png" mode="aspectFit" />
          </a>
        </view>
        <view class="flex-grow-1"></view>
        <view class="menu-btn-group">
          <a class="icon-menu-item" :href="contactUrl" target="_blank">
            <text class="icon-menu">📞</text>
          </a>
        </view>
        <!-- Desktop Language -->
        <view class="desktop-lang" @click="toggleLangPanel">
          <text>🌐</text>
          <text class="lang-select-text">{{ currentLocale === 'zh' ? '繁' : 'EN' }}</text>
        </view>
        <!-- Mobile Language -->
        <view class="mobile-lang-wrapper">
          <view class="mobile-lang-btn" :class="{ active: showMobileLang }" @click.stop="toggleMobileLang">
            <text>🌐</text>
            <text class="lang-select-text">{{ currentLocale === 'zh' ? '繁' : 'EN' }}</text>
          </view>
          <view class="mobile-lang-options" v-if="showMobileLang">
            <view
              v-for="opt in langOptions"
              :key="opt.value"
              class="lang-option"
              :class="{ current: currentLocale === opt.value }"
              @click="switchLanguage(opt.value)"
            >
              {{ opt.label }}
            </view>
          </view>
        </view>
      </nav>
    </view>

    <!-- Language Panel Overlay (Desktop) -->
    <view class="utility-panel-overlay" v-if="showLangPanel" @click="toggleLangPanel"></view>
    <view class="utility-panel" :class="{ open: showLangPanel }">
      <view class="utility-panel-inner">
        <view class="utility-panel__title">{{ langTitle }}</view>
        <view class="utility-panel__content">
          <view
            v-for="opt in langOptions"
            :key="opt.value"
            class="utility-panel__content-btn"
            :class="{ current: currentLocale === opt.value }"
            @click="switchLanguage(opt.value)"
          >
            {{ opt.label }}
          </view>
        </view>
        <view class="utility-panel-close-btn" @click="toggleLangPanel">✕</view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useI18n } from 'vue-i18n'

const { locale, t } = useI18n()

const showLangPanel = ref(false)
const showMobileLang = ref(false)
const contactUrl = 'https://www.prudential.com.hk/scws/pages/tc/contact-us'

const currentLocale = computed(() => locale.value)
const langTitle = computed(() => t('header.languageTitle'))

const langOptions = computed(() => [
  { value: 'en', label: 'English' },
  { value: 'zh', label: '繁體中文' },
])

function toggleLangPanel() {
  showLangPanel.value = !showLangPanel.value
}

function toggleMobileLang() {
  showMobileLang.value = !showMobileLang.value
}

function switchLanguage(lang: string) {
  locale.value = lang
  showLangPanel.value = false
  showMobileLang.value = false
}

function onDocumentClick() {
  showMobileLang.value = false
}

onMounted(() => {
  document.addEventListener('click', onDocumentClick)
})

onUnmounted(() => {
  document.removeEventListener('click', onDocumentClick)
})
</script>

<style lang="scss" scoped>
.site-header {
  width: 100%;
  position: relative;
  z-index: 100;
}

.nav-container {
  box-shadow: 0px 0px 80px rgba(0, 0, 0, 0.08);
  background: white;
}

.navbar {
  display: flex;
  align-items: center;
  height: 66px;
  padding: 0 1.375rem;
  flex-wrap: nowrap;
  max-width: 1366px;
  margin: 0 auto;

  @media (min-width: 992px) {
    height: 90px;
    padding: 0;
  }
}

.nav-title {
  display: flex;
  align-items: center;

  a {
    display: flex;
    text-decoration: none;
  }

  .logo {
    height: 30px;
    width: 112px;

    @media (min-width: 992px) {
      height: 40px;
      width: 150px;
    }
  }
}

.flex-grow-1 {
  flex: 1;
}

.menu-btn-group {
  margin-right: 1rem;
  min-width: fit-content;
  display: flex;
  align-items: center;
}

.icon-menu-item {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  color: #1B365D;
  text-decoration: none;
  vertical-align: middle;

  &:hover {
    background: #f5f5f5;
  }
}

.icon-menu {
  font-size: 20px;
}

// Desktop language
.desktop-lang {
  display: none;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  color: #1B365D;
  min-width: fit-content;

  @media (min-width: 992px) {
    display: flex;
  }
}

.lang-select-text {
  font-size: 15px;
}

// Mobile language
.mobile-lang-wrapper {
  display: flex;
  align-items: center;
  position: relative;

  @media (min-width: 992px) {
    display: none;
  }
}

.mobile-lang-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  color: #1B365D;
  padding: 8px;

  &.active {
    color: #ED1B2E;
  }
}

.mobile-lang-options {
  position: absolute;
  top: calc(100% + 2px);
  right: 0;
  background: white;
  z-index: 3;
  width: fit-content;
  min-width: 150px;
  border-radius: 10px;
  box-shadow: 0px 0px 80px 0px rgba(0, 0, 0, 0.08);
}

.lang-option {
  padding: 20px 10px 20px 26px;
  cursor: pointer;
  font-size: 15px;

  &:hover {
    color: white;
    background: #E5EAEF;
  }

  &.current {
    font-weight: 600;
  }
}

// Language panel overlay
.utility-panel-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.3);
  z-index: 300;

  @media (max-width: 991px) {
    display: none;
  }
}

// Language panel
.utility-panel {
  display: flex;
  height: 0;
  overflow: hidden;
  transition: height 0.3s ease-in;
  background: white;
  border-top: 0.1rem solid #e5eaef;
  box-shadow: 0 0 16rem rgba(0, 0, 0, 0.1);
  position: relative;
  z-index: 301;

  &.open {
    height: auto;
    padding: 20px 0;
  }

  @media (max-width: 991px) {
    display: none;
  }
}

.utility-panel-inner {
  display: flex;
  align-items: center;
  max-width: 1366px;
  margin: 0 auto;
  width: 100%;
  padding: 0 1.375rem;
}

.utility-panel__title {
  padding-right: 60px;
  color: black;
  font-weight: 700;
  font-size: 20px;
  white-space: nowrap;
}

.utility-panel__content {
  display: flex;
  flex-shrink: 0;
  gap: 32px;
}

.utility-panel__content-btn {
  display: block;
  min-width: 1rem;
  background: white;
  cursor: pointer;
  text-align: center;
  color: black;
  font-weight: 500;
  font-size: 16px;
  line-height: 28px;
  border: 2px solid #E5EAEF;
  border-radius: 52px;
  padding: 8px 24px;
  text-decoration: none;

  &:hover {
    text-decoration: none;
  }

  &.current {
    border-color: #ED1B2E;
  }
}

.utility-panel-close-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 2rem;
  min-width: 2rem;
  height: 2rem;
  background: #EEEEEE;
  border: none;
  border-radius: 50%;
  cursor: pointer;
  color: black;
  margin-left: 6rem;
  margin-top: 0.4rem;
  font-size: 14px;

  &:focus {
    outline: none;
  }
}
</style>
