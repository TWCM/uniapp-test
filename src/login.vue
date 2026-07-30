<template>
  <view class="page-wrapper">
    <LoginHeader />
    <view id="wrapper">
      <main id="site-main">
        <view class="container-fluid-center flex-container login-bg-primary">
          <view class="mobile-full-width">
            <view class="loginContainer">
              <LoginForm />
              <AppDownload />
            </view>
          </view>
        </view>
      </main>
    </view>
    <LoginFooter />
  </view>
</template>

<script setup lang="ts">
import LoginHeader from '@/components/LoginHeader.vue'
import LoginFooter from '@/components/LoginFooter.vue'
import LoginForm from '@/components/LoginForm.vue'
import AppDownload from '@/components/AppDownload.vue'
</script>

<style lang="scss" scoped>
.page-wrapper {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

#wrapper {
  flex: 1;
  display: flex;
  flex-direction: column;
}

#site-main {
  color: black;
  font-size: 16px;
  flex: 1;
  display: flex;
  flex-direction: column;
  background-color: #F7F7F7;
}

// Main outer container: constrained width + centered via margin
.container-fluid-center {
  width: 100%;
  flex: 1;

  @media (min-width: 992px) {
    max-width: 1200px;
    margin-left: 100px;
    margin-right: 100px;
  }

  @media (min-width: 1300px) {
    max-width: 1200px;
    margin-left: auto;
    margin-right: auto;
  }
}

// Flex centering of child within the container
.flex-container {
  display: flex;
  justify-content: center;
}

.login-bg-primary {
  // background moved to #site-main for full-screen coverage
}

// Child: shrink to fit on desktop so flex centering works
.mobile-full-width {
  width: 100%;

  @media (min-width: 992px) {
    width: auto;
    flex-shrink: 0;
  }
}

// Login card container
.loginContainer {
  padding-top: 40px;
  padding-bottom: 40px;
  padding-left: 22px;
  padding-right: 22px;

  @media (min-width: 992px) {
    padding-top: 80px;
    padding-bottom: 80px;
    padding-left: 0;
    padding-right: 0;
    max-width: 650px;
    margin-left: auto;
    margin-right: auto;
  }
}
</style>
