<template>
  <view class="index-container">
    <view class="welcome-section">
      <image src="/static/logo.png" class="logo" mode="aspectFit" />
      <text class="welcome-text">欢迎使用uni-app</text>
      <text class="subtitle">这是一个包含登录注册功能的示例应用</text>
    </view>
    <view class="button-section">
      <button class="primary-button" @click="goToLogin">登录</button>
      <button class="secondary-button" @click="goToRegister">注册</button>
    </view>
  </view>
</template>

<script>
export default {
  data() {
    return {}
  },
  methods: {
    goToLogin() {
      uni.navigateTo({
        url: '/pages/login/login'
      })
    },
    goToRegister() {
      uni.navigateTo({
        url: '/pages/register/register'
      })
    }
  }
}
</script>

<style scoped>
.index-container {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background-color: #f5f5f5;
  padding: 40rpx;
}

.welcome-section {
  text-align: center;
  margin-bottom: 80rpx;
}

.logo {
  width: 200rpx;
  height: 200rpx;
  margin-bottom: 40rpx;
}

.welcome-text {
  font-size: 36rpx;
  font-weight: bold;
  color: #333;
  margin-bottom: 20rpx;
}

.subtitle {
  font-size: 28rpx;
  color: #666;
}

.button-section {
  width: 100%;
  max-width: 400rpx;
}

.primary-button {
  width: 100%;
  height: 80rpx;
  line-height: 80rpx;
  font-size: 32rpx;
  background-color: #007AFF;
  color: #fff;
  border-radius: 40rpx;
  margin-bottom: 20rpx;
}

.secondary-button {
  width: 100%;
  height: 80rpx;
  line-height: 80rpx;
  font-size: 32rpx;
  background-color: #fff;
  color: #007AFF;
  border: 1rpx solid #007AFF;
  border-radius: 40rpx;
}
</style>