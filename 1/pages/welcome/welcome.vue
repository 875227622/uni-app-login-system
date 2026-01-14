<template>
  <view class="welcome-container">
    <view class="welcome-section">
      <image src="/static/logo.png" class="logo" mode="aspectFit" />
      <text class="welcome-text">欢迎光临！</text>
      <text class="subtitle">您已成功登录系统</text>
      <text class="username">{{ username }}</text>
    </view>
    <view class="info-section">
      <view class="info-item">
        <text class="info-label">登录时间：</text>
        <text class="info-value">{{ loginTime }}</text>
      </view>
      <view class="info-item">
        <text class="info-label">服务器状态：</text>
        <text class="info-value online">在线</text>
      </view>
    </view>
    <view class="button-section">
      <button class="logout-button" @click="logout">退出登录</button>
    </view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      username: '',
      loginTime: ''
    }
  },
  onLoad() {
    // 获取用户信息
    const userInfo = uni.getStorageSync('userInfo')
    if (userInfo) {
      this.username = userInfo.username
    }
    
    // 设置登录时间
    this.loginTime = new Date().toLocaleString()
  },
  methods: {
    logout() {
      // 清除用户信息
      uni.removeStorageSync('userInfo')
      
      // 跳转到登录页面
      uni.redirectTo({
        url: '/pages/login/login'
      })
    }
  }
}
</script>

<style scoped>
.welcome-container {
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
  font-size: 48rpx;
  font-weight: bold;
  color: #333;
  margin-bottom: 20rpx;
}

.subtitle {
  font-size: 32rpx;
  color: #666;
  margin-bottom: 40rpx;
}

.username {
  font-size: 36rpx;
  color: #007AFF;
  font-weight: 600;
}

.info-section {
  width: 100%;
  max-width: 400rpx;
  background-color: #fff;
  border-radius: 20rpx;
  padding: 40rpx;
  margin-bottom: 80rpx;
  box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.1);
}

.info-item {
  display: flex;
  justify-content: space-between;
  margin-bottom: 20rpx;
  padding-bottom: 20rpx;
  border-bottom: 1rpx solid #f0f0f0;
}

.info-item:last-child {
  margin-bottom: 0;
  padding-bottom: 0;
  border-bottom: none;
}

.info-label {
  font-size: 28rpx;
  color: #666;
}

.info-value {
  font-size: 28rpx;
  color: #333;
}

.info-value.online {
  color: #07C160;
}

.button-section {
  width: 100%;
  max-width: 400rpx;
}

.logout-button {
  width: 100%;
  height: 80rpx;
  line-height: 80rpx;
  font-size: 32rpx;
  background-color: #fff;
  color: #FF3B30;
  border: 1rpx solid #FF3B30;
  border-radius: 40rpx;
}
</style>