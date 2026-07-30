<template>
  <view class="embed-page">
    <view class="embed-header">
      <image class="logo" src="/static/images/my-prudential.png" mode="aspectFit" />
    </view>
    <web-view :src="originalUrl"></web-view>
  </view>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

const { locale } = useI18n()

const originalUrl = computed(() => {
  const lang = locale.value === 'zh' ? 'zh' : 'en'
  return `https://www.prudential.com.hk/scws/member?locale=${lang}`
})
</script>

<style lang="scss" scoped>
.embed-page {
  display: flex;
  flex-direction: column;
  height: 100vh;
  background: #F7F7F7;
}

.embed-header {
  display: flex;
  align-items: center;
  height: 66px;
  padding: 0 22px;
  background: white;
  box-shadow: 0px 0px 80px rgba(0, 0, 0, 0.08);

  @media (min-width: 992px) {
    height: 90px;
    padding: 0 100px;
  }
}

.logo {
  height: 30px;
  width: 112px;

  @media (min-width: 992px) {
    height: 40px;
    width: 150px;
  }
}
</style>
