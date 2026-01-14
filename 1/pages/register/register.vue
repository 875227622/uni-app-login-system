<template>
  <view class="register-container">
    <view class="header">
      <text class="title">用户注册</text>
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
      <view class="form-item">
        <text class="label">确认密码</text>
        <input 
          class="input" 
          v-model="form.confirmPassword" 
          placeholder="请确认密码" 
          placeholder-class="placeholder"
          password
        />
      </view>
      <button 
        class="register-button" 
        @click="register"
        :loading="loading"
        :disabled="loading"
      >
        {{ loading ? '注册中...' : '注册' }}
      </button>
      <view class="footer">
        <text class="login-link" @click="goToLogin">已有账号？立即登录</text>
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
        password: '',
        confirmPassword: ''
      },
      loading: false
    }
  },
  methods: {
    register() {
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
      if (this.form.password !== this.form.confirmPassword) {
        uni.showToast({
          title: '两次输入的密码不一致',
          icon: 'none'
        })
        return
      }
      
      this.loading = true
      
      // 调用后端注册API
      uni.request({
        url: '/api/register',
        method: 'POST',
        data: {
          username: this.form.username,
          password: this.form.password
        },
        success: (res) => {
          this.loading = false
          if (res.data.code === 200) {
            uni.showToast({
              title: '注册成功，请登录',
              icon: 'success'
            })
            setTimeout(() => {
              uni.navigateBack()
            }, 1500)
          } else {
            uni.showToast({
              title: res.data.message || '注册失败',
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
          console.error('注册失败:', err)
        }
      })
    },
    goToLogin() {
      uni.navigateBack()
    }
  }
}
</script>

<style scoped>
.register-container {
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

.register-button {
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

.login-link {
  font-size: 28rpx;
  color: #007AFF;
}
</style>