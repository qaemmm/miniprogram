// 30道健康评估题目配置
const questions = [
    // 模块一：基础与身体指标 (5题)
    {
        id: 1,
        category: "基础指标",
        title: "你的性别是？",
        options: [
            { text: "男", score: 0 },
            { text: "女", score: 5 }
        ]
    },
    {
        id: 2,
        category: "基础指标",
        title: "你的体型（BMI）状况？",
        options: [
            { text: "正常", score: 1 },
            { text: "超重/肥胖", score: -3 },
            { text: "过瘦", score: -1 }
        ]
    },
    {
        id: 3,
        category: "基础指标",
        title: "你每年的体检频率？",
        options: [
            { text: "每年一次", score: 2 },
            { text: "几年一次", score: 0 },
            { text: "从不体检", score: -2 }
        ]
    },
    {
        id: 4,
        category: "基础指标",
        title: "你的腰围情况？",
        options: [
            { text: "正常", score: 0 },
            { text: "有啤酒肚/腹部赘肉多", score: -2 }
        ]
    },
    {
        id: 5,
        category: "基础指标",
        title: "你的静息心率（平静时）？",
        options: [
            { text: "60-75次/分", score: 1 },
            { text: "<60次/分", score: 2 },
            { text: ">80次/分", score: -2 }
        ]
    },

    // 模块二：生活习惯 (8题)
    {
        id: 6,
        category: "生活习惯",
        title: "你吸烟吗？",
        options: [
            { text: "从不", score: 2 },
            { text: "已戒烟", score: 0 },
            { text: "偶尔", score: -3 },
            { text: "经常/每天", score: -6 }
        ]
    },
    {
        id: 7,
        category: "生活习惯",
        title: "你喝酒的频率？",
        options: [
            { text: "滴酒不沾", score: 1 },
            { text: "偶尔小酌", score: 0 },
            { text: "经常酗酒", score: -4 }
        ]
    },
    {
        id: 8,
        category: "生活习惯",
        title: "你每天的睡眠时间？",
        options: [
            { text: "7-8小时", score: 2 },
            { text: "6小时以下", score: -2 },
            { text: "9小时以上", score: -1 }
        ]
    },
    {
        id: 9,
        category: "生活习惯",
        title: "你通常几点睡觉？",
        options: [
            { text: "23点前", score: 1 },
            { text: "23-1点", score: 0 },
            { text: "凌晨1点后", score: -3 }
        ]
    },
    {
        id: 10,
        category: "生活习惯",
        title: "你有午睡的习惯吗？",
        options: [
            { text: "经常，20分钟左右", score: 1 },
            { text: "偶尔", score: 0 },
            { text: "从不", score: 0 }
        ]
    },
    {
        id: 11,
        category: "生活习惯",
        title: "你每天喝水的量？",
        options: [
            { text: "8杯水/2L以上", score: 1 },
            { text: "喝得很少", score: -1 }
        ]
    },
    {
        id: 12,
        category: "生活习惯",
        title: "你使用牙线的频率？",
        options: [
            { text: "每天", score: 1.5 },
            { text: "从不", score: 0 }
        ]
    },
    {
        id: 13,
        category: "生活习惯",
        title: "你每天坐着的时间？",
        options: [
            { text: "<4小时", score: 1 },
            { text: "4-8小时", score: 0 },
            { text: ">8小时", score: -2 }
        ]
    },

    // 模块三：饮食结构 (7题)
    {
        id: 14,
        category: "饮食结构",
        title: "你吃早餐的习惯？",
        options: [
            { text: "每天吃，营养均衡", score: 2 },
            { text: "偶尔吃", score: 0 },
            { text: "经常不吃", score: -2 }
        ]
    },
    {
        id: 15,
        category: "饮食结构",
        title: "你吃蔬菜水果的频率？",
        options: [
            { text: "每餐都有", score: 2 },
            { text: "每天一次", score: 0 },
            { text: "很少吃", score: -2 }
        ]
    },
    {
        id: 16,
        category: "饮食结构",
        title: "你喜欢吃甜食/喝奶茶吗？",
        options: [
            { text: "基本不碰", score: 1 },
            { text: "每周1-2次", score: -1 },
            { text: "几乎每天", score: -3 }
        ]
    },
    {
        id: 17,
        category: "饮食结构",
        title: "你吃红肉（猪牛羊）的频率？",
        options: [
            { text: "适量", score: 0 },
            { text: "每天大量吃", score: -2 }
        ]
    },
    {
        id: 18,
        category: "饮食结构",
        title: "你吃深海鱼类/坚果吗？",
        options: [
            { text: "每周都有", score: 1.5 },
            { text: "很少", score: 0 }
        ]
    },
    {
        id: 19,
        category: "饮食结构",
        title: "你的口味偏好？",
        options: [
            { text: "清淡", score: 1 },
            { text: "重油重盐/辛辣", score: -2 }
        ]
    },
    {
        id: 20,
        category: "饮食结构",
        title: "你吃夜宵吗？",
        options: [
            { text: "从不", score: 1 },
            { text: "经常", score: -2 }
        ]
    },

    // 模块四：运动与心理 (6题)
    {
        id: 21,
        category: "运动与心理",
        title: "你每周的运动频率？",
        options: [
            { text: "3次以上", score: 3 },
            { text: "1-2次", score: 1 },
            { text: "几乎不运动", score: -2 }
        ]
    },
    {
        id: 22,
        category: "运动与心理",
        title: "运动时的强度？",
        options: [
            { text: "会出汗/微喘", score: 1 },
            { text: "散步为主", score: 0 },
            { text: "不适用", score: 0 }
        ]
    },
    {
        id: 23,
        category: "运动与心理",
        title: "你最近的压力水平？",
        options: [
            { text: "放松/愉快", score: 1.5 },
            { text: "偶尔焦虑", score: 0 },
            { text: "压力极大", score: -3 }
        ]
    },
    {
        id: 24,
        category: "运动与心理",
        title: "你与家人朋友的联系频率？",
        options: [
            { text: "经常聚会/聊天", score: 1.5 },
            { text: "独来独往", score: -1 }
        ]
    },
    {
        id: 25,
        category: "运动与心理",
        title: "你通常如何处理愤怒？",
        options: [
            { text: "冷静沟通", score: 1 },
            { text: "生闷气/爆发", score: -2 }
        ]
    },
    {
        id: 26,
        category: "运动与心理",
        title: "你觉得自己是个乐观的人吗？",
        options: [
            { text: "是", score: 2 },
            { text: "不是/悲观", score: -1 }
        ]
    },

    // 模块五：家族与环境 (4题)
    {
        id: 27,
        category: "家族与环境",
        title: "你的父母或祖父母有长寿者(>85岁)吗？",
        options: [
            { text: "有，多位", score: 3 },
            { text: "有一位", score: 1 },
            { text: "没有", score: 0 }
        ]
    },
    {
        id: 28,
        category: "家族与环境",
        title: "你的家族有三高或癌症病史吗？",
        options: [
            { text: "没有", score: 1 },
            { text: "有", score: -2 }
        ]
    },
    {
        id: 29,
        category: "家族与环境",
        title: "你居住的环境空气质量？",
        options: [
            { text: "优良/乡村", score: 1 },
            { text: "一般", score: 0 },
            { text: "经常雾霾/污染", score: -1 }
        ]
    },
    {
        id: 30,
        category: "家族与环境",
        title: "你的受教育程度？",
        options: [
            { text: "本科及以上", score: 1 },
            { text: "高中/大专", score: 0 },
            { text: "其他", score: 0 }
        ]
    }
];

module.exports = questions;
