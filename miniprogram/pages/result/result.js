// pages/result/result.js
Page({
    data: {
        predictedAge: 0
    },

    onLoad(options) {
        // 从URL参数或全局数据获取结果
        let age = options.age;

        if (!age) {
            const app = getApp();
            age = app.globalData.predictedAge || 76;
        }

        this.setData({
            predictedAge: age
        });
    },

    // 返回首页
    goHome() {
        wx.reLaunch({
            url: '/pages/home/home'
        });
    },

    // 重新测试
    retakeTest() {
        wx.reLaunch({
            url: '/pages/question/question'
        });
    }
});
