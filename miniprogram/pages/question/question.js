// pages/question/question.js
const questions = require('../../data/questions.js');

Page({
    data: {
        questions: questions,
        currentIndex: 0,
        currentQuestion: {},
        answers: [], // 存储用户的答案 [{questionId, optionIndex, score}]
        selectedIndex: null, // 当前题目选中的选项索引
        progress: 0,
        hasSelected: false
    },

    onLoad() {
        // 初始化
        this.initAnswers();
        this.loadQuestion();
    },

    // 初始化答案数组
    initAnswers() {
        const answers = new Array(30).fill(null);
        this.setData({ answers });
    },

    // 加载当前题目
    loadQuestion() {
        const { currentIndex, questions, answers } = this.data;
        const currentQuestion = questions[currentIndex];
        const selectedIndex = answers[currentIndex];
        const progress = ((currentIndex + 1) / 30 * 100).toFixed(1);

        this.setData({
            currentQuestion,
            selectedIndex,
            progress,
            hasSelected: selectedIndex !== null
        });
    },

    // 选择选项
    selectOption(e) {
        const index = e.currentTarget.dataset.index;
        const { currentIndex, answers, currentQuestion } = this.data;

        // 记录答案
        answers[currentIndex] = index;

        this.setData({
            selectedIndex: index,
            answers,
            hasSelected: true
        });

        // 自动跳转下一题（延迟300ms，让用户看到选中效果）
        setTimeout(() => {
            this.nextQuestion();
        }, 300);
    },

    // 下一题
    nextQuestion() {
        const { currentIndex, hasSelected } = this.data;

        if (!hasSelected) {
            wx.showToast({
                title: '请选择一个选项',
                icon: 'none'
            });
            return;
        }

        if (currentIndex < 29) {
            // 继续下一题
            this.setData({
                currentIndex: currentIndex + 1
            }, () => {
                this.loadQuestion();
            });
        } else {
            // 最后一题，计算结果并跳转
            this.calculateAndNavigate();
        }
    },

    // 上一题
    prevQuestion() {
        const { currentIndex } = this.data;

        if (currentIndex > 0) {
            this.setData({
                currentIndex: currentIndex - 1
            }, () => {
                this.loadQuestion();
            });
        }
    },

    // 计算结果并跳转
    calculateAndNavigate() {
        const { answers, questions } = this.data;

        // 计算寿命
        let baseAge = 76; // 基准寿命

        answers.forEach((optionIndex, questionIndex) => {
            if (optionIndex !== null) {
                const question = questions[questionIndex];
                const selectedOption = question.options[optionIndex];
                baseAge += selectedOption.score;
            }
        });

        // 限制范围 50-100
        const finalAge = Math.max(50, Math.min(100, Math.round(baseAge)));

        // 保存到全局数据
        const app = getApp();
        app.globalData.userAnswers = answers;
        app.globalData.predictedAge = finalAge;

        // 跳转到结果页
        wx.redirectTo({
            url: `/pages/result/result?age=${finalAge}`
        });
    }
});
