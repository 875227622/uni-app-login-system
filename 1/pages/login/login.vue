<template>
  <view class="login-container">
    <view class="header">
      <text class="title">用户登录</text>
    </view>
    <view class="form">
      <view class="form-item">
        <text class="label">账号</text>
        <input 
          class="input" 
          v-model="form.username" 
          placeholder="请输入账号" 
          placeholder-class="placeholder"
        />
      </view>
      <view class="form-item">
        <text class="label">密码</text>
        <input 
          class="input" 
          v-model="form.password" 
          placeholder="请输入密码" 
          placeholder-class="placeholder"
          password
        />
      </view>
      <button 
        class="login-button" 
        @click="login"
        :loading="loading"
        :disabled="loading"
      >
        {{ loading ? '登录中...' : '登录' }}
      </button>
      <view class="footer">
        <text class="register-link" @click="goToRegister">立即注册</text>
      </view>
    </view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      form: {
        username: '',
        password: ''
      },
      loading: false
    }
  },
  methods: {
    login() {
      if (!this.form.username) {
        uni.showToast({
          title: '请输入账号',
          icon: 'none'
        })
        return
      }
      if (!this.form.password) {
        uni.showToast({
          title: '请输入密码',
          icon: 'none'
        })
        return
      }
      
      this.loading = true
      
      // 调用后端登录API
      uni.request({
        url: '/api/login',
        method: 'POST',
        data: {
          username: this.form.username,
          password: this.form.password
        },
        success: (res) => {
          this.loading = false
          if (res.data.code === 200) {
            uni.setStorageSync('userInfo', {
              username: res.data.data.username,
              token: res.data.data.token
            })
            uni.showToast({
              title: '登录成功',
              icon: 'success'
            })
            setTimeout(() => {
              uni.redirectTo({
                url: '/pages/welcome/welcome'
              })
            }, 1500)
          } else {
            uni.showToast({
              title: res.data.message || '登录失败',
              icon: 'none'
            })
          }
        },
        fail: (err) => {
          this.loading = false
          uni.showToast({
            title: '网络错误，请稍后重试',
            icon: 'none'
          })
          console.error('登录失败:', err)
        }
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
.login-container {
  min-height: 100vh;
  background-color: #f5f5f5;
  padding: 40rpx;
}

.header {
  margin-top: 100rpx;
  margin-bottom: 80rpx;
  text-align: center;
}

.title {
  font-size: 40rpx;
  font-weight: bold;
  color: #333;
}

.form {
  background-color: #fff;
  border-radius: 20rpx;
  padding: 40rpx;
  box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.1);
}

.form-item {
  margin-bottom: 40rpx;
}

.label {
  display: block;
  font-size: 28rpx;
  color: #333;
  margin-bottom: 12rpx;
}

.input {
  width: 100%;
  height: 80rpx;
  line-height: 80rpx;
  font-size: 30rpx;
  border: 1rpx solid #e5e5e5;
  border-radius: 10rpx;
  padding: 0 20rpx;
}

.placeholder {
  color: #999;
}

.login-button {
  width: 100%;
  height: 80rpx;
  line-height: 80rpx;
  font-size: 32rpx;
  background-color: #007AFF;
  color: #fff;
  border-radius: 40rpx;
  margin-top: 20rpx;
}

.footer {
  text-align: center;
  margin-top: 40rpx;
}

.register-link {
  font-size: 28rpx;
  color: #007AFF;
}
</style>