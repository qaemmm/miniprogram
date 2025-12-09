// app.js
App({
  onLaunch() {
    // 小程序启动
    console.log('生命时钟小程序启动');
  },
  
  globalData: {
    // 全局数据
    userAnswers: [], // 用户答案
    predictedAge: 0  // 预测寿命
  }
})
