<template>
  <view class="login-form">
    <view class="content-title">{{ t('login.title') }}</view>

    <!-- Error Message -->
    <view class="errorMsg" v-if="errorMsg">
      <view class="errorMsg-title">{{ errorTitle }}</view>
      <view class="errorMsg-text">{{ errorMsg }}</view>
    </view>

    <form @submit.prevent="handleLogin">
      <!-- Login Type Radio -->
      <view class="form-group-loginId-type">
        <view id="login-type">
          <view class="radio-input" @click="loginType = 'passport'; onLoginTypeChange()">
            <view class="radio-circle" :class="{ checked: loginType === 'passport' }">
              <view class="radio-dot" v-if="loginType === 'passport'"></view>
            </view>
            <label>{{ t('login.loginTypePassport') }}
              <text class="ficon-info" @click.stop="showTooltip = !showTooltip">ⓘ</text>
            </label>
          </view>
          <view class="radio-input" @click="loginType = 'username'; onLoginTypeChange()">
            <view class="radio-circle" :class="{ checked: loginType === 'username' }">
              <view class="radio-dot" v-if="loginType === 'username'"></view>
            </view>
            <label>{{ t('login.loginTypeUsername') }}</label>
          </view>
        </view>
      </view>

      <!-- Tooltip -->
      <view class="tooltip-box" v-if="showTooltip" @click.stop="showTooltip = false">
        <view v-html="t('login.passportTooltip')"></view>
      </view>

      <!-- Username Field -->
      <view class="form-group form-group--lg" v-show="loginType === 'username'">
        <view class="input-wrapper">
          <view class="input-card-wrapper">
            <view class="input-card-bg"></view>
            <view class="mt-form" :class="{ 'mt-form--notempty': !!username, 'mt-form--labelfixed': usernameFocus || !!username }">
              <input
                id="loginform-id"
                type="text"
                class="form-control form-control-loginID"
                maxlength="15"
                v-model="username"
                @focus="usernameFocus = true"
                @blur="usernameFocus = false"
                @keyup.enter="handleLogin"
              />
              <label for="loginform-id">{{ t('login.usernameLabel') }}</label>
            </view>
          </view>
          <view class="input-error" v-if="errors.username">{{ errors.username }}</view>
          <view class="text-right mt-2">
            <a class="forgot-link" href="#" @click.prevent="openForgotUsername">{{ t('login.forgotUsername') }}</a>
          </view>
        </view>
      </view>

      <!-- Passport/ID Field -->
      <view class="form-group form-group--lg" v-show="loginType === 'passport'">
        <view class="input-wrapper">
          <view class="input-card-wrapper">
            <view class="input-card-bg"></view>
            <view class="mt-form mt-form--hasicon" :class="{ 'mt-form--notempty': !!passportNo, 'mt-form--labelfixed': passportFocus || !!passportNo }">
              <input
                id="loginform-idNum"
                :type="showPassport ? 'text' : 'password'"
                class="form-control form-control-idNum"
                v-model="passportNo"
                @focus="passportFocus = true"
                @blur="passportFocus = false"
                @keyup.enter="handleLogin"
                autocomplete="new-password"
                maxlength="20"
              />
              <label for="loginform-idNum">{{ t('login.passportLabel') }}</label>
              <button type="button" class="eye-toggle-btn" @click="showPassport = !showPassport" :aria-label="showPassport ? 'Hide' : 'Show'">
                <svg v-if="!showPassport" width="22" height="16" viewBox="0 0 22 16" fill="none">
                  <path d="M11 0.5C6 0.5 1.73 3.61 0 8C1.73 12.39 6 15.5 11 15.5C16 15.5 20.27 12.39 22 8C20.27 3.61 16 0.5 11 0.5ZM11 13C8.24 13 6 10.76 6 8C6 5.24 8.24 3 11 3C13.76 3 16 5.24 16 8C16 10.76 13.76 13 11 13ZM11 5C9.34 5 8 6.34 8 8C8 9.66 9.34 11 11 11C12.66 11 14 9.66 14 8C14 6.34 12.66 5 11 5Z" fill="#999"/>
                </svg>
                <svg v-else width="22" height="16" viewBox="0 0 22 16" fill="none">
                  <path d="M11 3C13.76 3 16 5.24 16 8C16 8.65 15.87 9.27 15.64 9.83L17.58 11.77C19.04 10.69 20.18 9.21 20.97 7.53C20.26 5.8 19.06 4.28 17.53 3.17C15.58 1.7 13.31 0.89 11 0.89C9.72 0.89 8.46 1.14 7.27 1.62L8.66 3.01C9.42 3.02 10.21 3.03 11 3ZM1.79 0.59L0.38 2L3.44 5.06C1.8 6.16 0.5 7.72 0 9.69C1.73 14.08 6 17.19 11 17.19C12.72 17.19 14.39 16.82 15.92 16.14L19.21 19.44L20.62 18.03L1.79 0.59ZM6.53 6.74L8.43 8.64C8.37 8.76 8.34 8.88 8.34 9C8.34 10.47 9.53 11.66 11 11.66C11.12 11.66 11.24 11.63 11.36 11.57L13.26 13.47C12.58 13.8 11.82 13.99 11 13.99C8.24 13.99 6.01 11.76 6.01 9C6.01 8.18 6.2 7.42 6.53 6.74ZM10.4 6.31L12.18 8.09L12.2 8C12.2 7.34 11.66 6.8 11 6.8L10.4 6.31Z" fill="#999"/>
                </svg>
              </button>
            </view>
          </view>
          <view class="input-error" v-if="errors.passport">{{ errors.passport }}</view>
          <view class="input-tips">{{ t('login.passportTip1') }}</view>
          <view class="input-tips">{{ t('login.passportTip2') }}</view>
        </view>
      </view>

      <!-- Password Field -->
      <view class="form-group form-group--lg">
        <view class="input-wrapper">
          <view class="input-card-wrapper">
            <view class="input-card-bg"></view>
            <view class="mt-form mt-form--hasicon" :class="{ 'mt-form--notempty': !!password, 'mt-form--labelfixed': passwordFocus || !!password }">
              <input
                id="loginform-password"
                :type="showPassword ? 'text' : 'password'"
                class="form-control"
                v-model="password"
                @focus="passwordFocus = true"
                @blur="passwordFocus = false"
                @keyup.enter="handleLogin"
                autocomplete="off"
                maxlength="15"
              />
              <label for="loginform-password">{{ t('login.passwordLabel') }}</label>
              <button type="button" class="eye-toggle-btn" @click="showPassword = !showPassword" :aria-label="showPassword ? 'Hide' : 'Show'">
                <svg v-if="!showPassword" width="22" height="16" viewBox="0 0 22 16" fill="none">
                  <path d="M11 0.5C6 0.5 1.73 3.61 0 8C1.73 12.39 6 15.5 11 15.5C16 15.5 20.27 12.39 22 8C20.27 3.61 16 0.5 11 0.5ZM11 13C8.24 13 6 10.76 6 8C6 5.24 8.24 3 11 3C13.76 3 16 5.24 16 8C16 10.76 13.76 13 11 13ZM11 5C9.34 5 8 6.34 8 8C8 9.66 9.34 11 11 11C12.66 11 14 9.66 14 8C14 6.34 12.66 5 11 5Z" fill="#999"/>
                </svg>
                <svg v-else width="22" height="16" viewBox="0 0 22 16" fill="none">
                  <path d="M11 3C13.76 3 16 5.24 16 8C16 8.65 15.87 9.27 15.64 9.83L17.58 11.77C19.04 10.69 20.18 9.21 20.97 7.53C20.26 5.8 19.06 4.28 17.53 3.17C15.58 1.7 13.31 0.89 11 0.89C9.72 0.89 8.46 1.14 7.27 1.62L8.66 3.01C9.42 3.02 10.21 3.03 11 3ZM1.79 0.59L0.38 2L3.44 5.06C1.8 6.16 0.5 7.72 0 9.69C1.73 14.08 6 17.19 11 17.19C12.72 17.19 14.39 16.82 15.92 16.14L19.21 19.44L20.62 18.03L1.79 0.59ZM6.53 6.74L8.43 8.64C8.37 8.76 8.34 8.88 8.34 9C8.34 10.47 9.53 11.66 11 11.66C11.12 11.66 11.24 11.63 11.36 11.57L13.26 13.47C12.58 13.8 11.82 13.99 11 13.99C8.24 13.99 6.01 11.76 6.01 9C6.01 8.18 6.2 7.42 6.53 6.74ZM10.4 6.31L12.18 8.09L12.2 8C12.2 7.34 11.66 6.8 11 6.8L10.4 6.31Z" fill="#999"/>
                </svg>
              </button>
            </view>
          </view>
          <view class="input-error" v-if="errors.password">{{ errors.password }}</view>
          <view class="text-right mt-2">
            <a class="forgot-link" href="#" @click.prevent="openForgotPassword">{{ t('login.forgotPassword') }}</a>
          </view>
        </view>
      </view>

      <!-- Login Button -->
      <view class="row mb-20">
        <view class="col-12">
          <view class="d-flex justify-content-center">
            <button type="submit" id="login-submit" class="primary_button" :disabled="submitting">
              {{ submitting ? '...' : t('login.loginButton') }}
            </button>
          </view>
        </view>
      </view>
    </form>

    <!-- Registration Link -->
    <view class="new-account">
      <text class="weight400">{{ t('login.newAccount') }}</text>
      &nbsp;
      <a class="register-link" :href="registerUrl" target="_blank">{{ t('login.register') }}</a>
    </view>

    <!-- Terms -->
    <view class="tnc-text weight400">
      <text>{{ t('login.termsPrefix') }}</text>
      &nbsp;
      <a class="terms-link" :href="disclaimerUrl" target="_blank">
        <u class="u-logindesc">{{ t('login.termsDisclaimer') }}</u>
      </a>
      <text>&nbsp;{{ t('login.termsAnd') }}&nbsp;</text>
      <a class="terms-link" :href="privacyUrl" target="_blank">
        <u class="u-logindesc">{{ t('login.termsPrivacy') }}</u>
      </a>
      <text>。</text>
    </view>

    <!-- Success Modal -->
    <view class="modal-overlay" v-if="showSuccess" @click="showSuccess = false"></view>
    <view class="modal-box" v-if="showSuccess">
      <view class="modal-icon">✓</view>
      <view class="modal-title">{{ t('login.loginSuccess') }}</view>
      <view class="modal-desc">{{ t('login.loginSuccessDesc') }}</view>
      <button class="modal-btn" @click="showSuccess = false">{{ t('login.loginButton') }}</button>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const loginType = ref('passport')
const username = ref('')
const passportNo = ref('')
const password = ref('')
const showPassport = ref(false)
const showPassword = ref(false)
const showTooltip = ref(false)
const usernameFocus = ref(false)
const passportFocus = ref(false)
const passwordFocus = ref(false)
const submitting = ref(false)
const showSuccess = ref(false)
const errorMsg = ref('')
const errorTitle = ref('')

const errors = reactive({
  username: '',
  passport: '',
  password: '',
})

const registerUrl = 'https://www.epolicyservices.prudential.com.hk/sesv2/member/registration?locale=zh'
const disclaimerUrl = 'https://www.prudential.com.hk/scws/pages/tc/disclaimer-intellectual-property-rights?noheader=Y'
const privacyUrl = 'https://www.prudential.com.hk/scws/pages/tc/privacy-policy?noheader=Y'

function onLoginTypeChange() {
  password.value = ''
  showPassport.value = false
  showPassword.value = false
  errors.username = ''
  errors.passport = ''
  errors.password = ''
  errorMsg.value = ''
}

function validate(): boolean {
  let valid = true
  errors.username = ''
  errors.passport = ''
  errors.password = ''
  errorMsg.value = ''

  if (loginType.value === 'username') {
    if (!username.value.trim()) {
      errors.username = t('login.usernameRequired')
      valid = false
    }
  } else {
    if (!passportNo.value.trim()) {
      errors.passport = t('login.passportRequired')
      valid = false
    }
  }

  if (!password.value.trim()) {
    errors.password = t('login.passwordRequired')
    valid = false
  }

  return valid
}

function handleLogin() {
  if (!validate()) return
  submitting.value = true
  errorMsg.value = ''

  setTimeout(() => {
    submitting.value = false
    showSuccess.value = true
  }, 1000)
}

function openForgotUsername() {
  uni.showModal({
    title: t('login.forgotUsername'),
    content: '此功能將導向至 Prudential 忘記用戶名稱頁面',
    confirmText: '前往',
    success: (res) => {
      if (res.confirm) {
        uni.setClipboardData({ data: 'https://www.epolicyservices.prudential.com.hk/sesv2/member/forgetLogin/', success: () => uni.showToast({ title: '連結已複製', icon: 'none' }) })
      }
    },
  })
}

function openForgotPassword() {
  uni.showModal({
    title: t('login.forgotPassword'),
    content: '此功能將導向至 Prudential 忘記密碼頁面',
    confirmText: '前往',
    success: (res) => {
      if (res.confirm) {
        uni.setClipboardData({ data: 'https://www.epolicyservices.prudential.com.hk/sesv2/member/forgetPassword/', success: () => uni.showToast({ title: '連結已複製', icon: 'none' }) })
      }
    },
  })
}
</script>

<style lang="scss" scoped>
.login-form {
  width: 100%;
}

// Title
.content-title {
  font-size: 24px;
  font-weight: 700;
  line-height: 32px;
  text-align: left;
  margin-bottom: 20px;

  @media (min-width: 992px) {
    font-size: 30px;
    line-height: 40px;
  }
}

// Error message
.errorMsg {
  background: transparent;
  border: 2px solid #ED1B2E;
  border-radius: 8px;
  padding: 20px 18px;
  font-weight: 400;
  font-size: 12px;
  line-height: 18px;
  margin-bottom: 16px;

  @media (min-width: 992px) {
    font-size: 14px;
    line-height: 22px;
  }
}

.errorMsg-title {
  text-align: start;
  font-style: normal;
  font-weight: 700;
  font-size: 18px;
  line-height: 28px;
  color: #ED1B2E;
}

.errorMsg-text {
  padding-left: unset;
}

// Login type radios
.form-group-loginId-type {
  background: transparent;
  margin-bottom: 20px;
}

#login-type {
  background: transparent;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 10px;

  @media (min-width: 768px) {
    flex-direction: row;
    align-items: center;
  }

  .radio-input {
    display: flex;
    align-items: center;
    margin-right: auto;
    cursor: pointer;
    padding: 4px 0;

    @media (min-width: 768px) {
      margin-right: 30px;
    }
  }

  label {
    color: black;
    font-size: 16px;
    line-height: 24px;
    display: flex;
    align-items: center;
    gap: 4px;
    cursor: pointer;

    @media (min-width: 992px) {
      font-size: 18px;
      line-height: 28px;
    }
  }
}

// Custom radio circle
.radio-circle {
  width: 24px;
  height: 24px;
  border: 2px solid rgba(0, 0, 0, 0.2);
  border-radius: 50%;
  margin-right: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  background: white;
  box-sizing: border-box;
  transition: border 0.2s;

  &.checked {
    border-color: #ED1B2E;
  }
}

.radio-dot {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: #ED1B2E;
  flex-shrink: 0;
}

.ficon-info {
  font-size: 16px;
  color: #999;
  cursor: pointer;
  margin-left: 2px;

  &:hover {
    color: #ED1B2E;
  }
}

// Tooltip box
.tooltip-box {
  background: white;
  border-radius: 8px;
  border: none;
  filter: drop-shadow(0px 12px 24px rgba(0, 0, 0, 0.24));
  max-width: 300px;
  padding: 16px 20px;
  margin-bottom: 20px;
  font-size: 13px;
  color: #333;
  line-height: 1.6;
  position: relative;

  &::before {
    content: ' ';
    position: absolute;
    top: -12px;
    left: 62px;
    background: transparent;
    width: 0;
    height: 0;
    border-left: 15px solid transparent;
    border-right: 15px solid transparent;
    border-bottom: 12px solid white;
  }
}

// Form group
.form-group {
  margin-bottom: 16px;
}

.form-group--lg {
  .input-wrapper {
    position: relative;

    .input-card-wrapper {
      position: relative;
      padding: 0 24px;

      .input-card-bg {
        position: absolute;
        top: 0;
        left: 0;
        background: white;
        border-radius: 8px;
        height: 70px;
        width: 100%;
        box-shadow: 0px 26px 30px rgba(0, 0, 0, 0.05);
      }
    }
  }

  .mt-form {
    height: 70px;
    padding-top: 33px !important;
    position: relative;

    input {
      font-weight: 300;
      height: 28px !important;
      font-size: 20px !important;
      line-height: 28px !important;
      border: none !important;
      outline: none;
      background: transparent;
      width: 100%;
      padding: 0;
      color: black;
      box-sizing: border-box;

      &:-webkit-autofill,
      &:-webkit-autofill:hover,
      &:-webkit-autofill:focus {
        -webkit-text-fill-color: black;
        -webkit-box-shadow: 0 0 0px 1000px white inset !important;
        transition: background-color 5000s ease-in-out 0s;
      }
    }

    .form-control ~ label {
      color: black;
      font-weight: 300;
      font-size: 20px;
      line-height: 28px;
      position: absolute;
      left: 0;
      top: 33px;
      transition: all 0.2s ease;
      pointer-events: none;
      white-space: nowrap;
    }

    &.mt-form--notempty,
    &.mt-form--labelfixed {
      .form-control ~ label {
        font-weight: 600;
        font-size: 22px;
        line-height: 24px;
        margin-top: 9px;
        top: 0;
      }
    }
  }

  .mt-form--hasicon {
    padding-right: 44px;
  }
}

// Eye toggle button inside input cards
.eye-toggle-btn {
  position: absolute;
  right: 0;
  top: 50%;
  transform: translateY(-50%);
  cursor: pointer;
  border: none;
  outline: none;
  box-shadow: none;
  background: none;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 2;
  line-height: 0;
  padding: 0;
  margin: 0;
  font-size: 0;

  &::after {
    border: none;
    outline: none;
    box-shadow: none;
    background: none;
  }

  &:hover {
    opacity: 0.7;
  }
}

.input-error {
  font-size: 14px;
  font-weight: 500;
  color: #ED1B2E;
  margin-top: 10px;
  line-height: 22px;
  padding-left: 24px;
}

.input-tips {
  font-style: normal;
  font-weight: 400;
  font-size: 14px;
  line-height: 22px;
  color: #666;
  margin-top: 4px;
  padding-left: 24px;

  &:nth-child(2) {
    margin-top: 10px;
  }
}

.text-right {
  text-align: right;
}

.mt-2 {
  margin-top: 8px;
}

.forgot-link {
  color: black !important;
  font-size: 14px;
  line-height: 22px;
  cursor: pointer;
  text-decoration: none;
  padding-right: 24px;

  &:hover {
    text-decoration: underline;
  }
}

// Login button row
.row {
  margin: 0;
}

.col-12 {
  width: 100%;
  padding: 0;
}

.d-flex {
  display: flex;
}

.justify-content-center {
  justify-content: center;
}

.mb-20 {
  margin-bottom: 20px;
  margin-top: 24px;
}

#login-submit {
  width: 100%;
  font-size: 18px;
  cursor: pointer;

  @media (min-width: 992px) {
    width: 200px;
  }
}

.primary_button {
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  padding: 12px 24px;
  gap: 10px;
  font-style: normal;
  font-weight: 600;
  font-size: 18px;
  line-height: 28px;
  text-align: center;
  background: #ED1B2E;
  color: white;
  border-radius: 52px;
  border: none;
  transition: all 0.2s ease-in-out;

  &:hover:not(:disabled) {
    box-shadow: 0px 12px 24px rgba(0, 0, 0, 0.24);
    transform: scale(1.02);
  }

  &:disabled {
    background: #DDDDDD;
    color: #999999;
  }
}

// Registration link
.new-account {
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 16px;
  font-size: 14px;
  color: #333;
}

.weight400 {
  font-weight: 400;
}

.register-link {
  color: #ED1B2E !important;
  font-weight: 500;
  font-size: 14px;
  line-height: 22px;
  text-decoration: none;
  cursor: pointer;

  &:hover {
    text-decoration: underline;
  }
}

// Terms
.tnc-text {
  font-size: 14px;
  line-height: 22px !important;
  text-align: center;
  color: #333;
  margin-bottom: 20px;
}

.terms-link {
  color: #ED1B2E !important;
  text-decoration: none;
  cursor: pointer;

  u.u-logindesc {
    text-decoration: none;
  }

  &:hover u.u-logindesc {
    text-decoration: underline;
  }
}

// Success Modal
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.4);
  z-index: 1000;
}

.modal-box {
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  background: white;
  border-radius: 8px;
  padding: 32px 24px 24px;
  z-index: 1001;
  min-width: 280px;
  max-width: 90vw;
  text-align: center;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
}

.modal-icon {
  width: 56px;
  height: 56px;
  border-radius: 50%;
  background: #52c41a;
  color: white;
  font-size: 28px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 16px;
}

.modal-title {
  font-size: 20px;
  font-weight: 600;
  color: #333;
  margin-bottom: 8px;
}

.modal-desc {
  font-size: 14px;
  color: #666;
  margin-bottom: 24px;
}

.modal-btn {
  width: 120px;
  height: 40px;
  background: #ED1B2E;
  color: white;
  font-size: 14px;
  font-weight: 500;
  border: none;
  border-radius: 52px;
  cursor: pointer;

  &:hover {
    box-shadow: 0 4px 12px rgba(0,0,0,0.2);
  }
}
</style>
