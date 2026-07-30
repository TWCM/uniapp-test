<template>
  <footer class="site-footer">
    <view class="login-footer-container">
      <view class="login-footer">
        <view class="footer-link">
          <a :href="regulatoryUrl" target="_blank" class="footer-primary">{{ t('footer.regulatory') }}</a>
          <a :href="securityUrl" target="_blank" class="footer-primary">{{ t('footer.security') }}</a>
        </view>
        <view class="footer-secondary">{{ t('footer.disclaimer') }}</view>
        <view class="footer-secondary">{{ t('footer.copyright') }}</view>
      </view>
    </view>
  </footer>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const regulatoryUrl = 'https://www.prudential.com.hk/tc/claims-support/customer-notices/regulatory-information?noheader=Y'
const securityUrl = 'https://www.prudential.com.hk/tc/claims-support/customer-notices/security-alerts?noheader=Y'
</script>

<style lang="scss" scoped>
.site-footer {
  width: 100%;
  background: #000;
}

.login-footer-container {
  max-width: 1366px;
  background: #000;
  margin: 0 auto;
}

.login-footer {
  padding: 25px;
  color: white;
  margin-left: auto;
  margin-right: auto;

  @media (min-width: 992px) {
    padding: 30px 17px;
  }
}

.footer-link {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  margin-bottom: 8px;

  @media (min-width: 992px) {
    justify-content: flex-start;
  }

  > a {
    font-size: 12px !important;
    line-height: 24px !important;
    text-decoration: none;

    &:not(:last-child)::after {
      content: "|";
      padding: 0 4px;
    }
  }
}

.footer-primary {
  color: white !important;
}

.footer-secondary {
  font-style: normal;
  font-weight: 400;
  font-size: 11px;
  line-height: 15px;
  color: #757575 !important;
  margin-bottom: 2px;
  text-align: center;

  @media (min-width: 992px) {
    text-align: left;
  }
}
</style>
