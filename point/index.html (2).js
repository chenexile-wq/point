// 第二阶段题目数据。第三阶段可基于 trait/score 汇总身份、属性和推荐路线。
window.QUESTION_DATA = [
  {
    id: "gate-1",
    place: "1号门",
    tag: "入校起点",
    title: "第一次站在校门口，你会先做什么？",
    scene: "报到当天，你拖着行李走到1号门，新的校园路线从眼前铺开。",
    options: [
      { text: "先确认报到点和宿舍路线，减少走错路的可能", trait: "plan", score: 2 },
      { text: "抬头看看周围建筑，顺手拍下第一张校园照片", trait: "explore", score: 2 },
      { text: "主动问问志愿者，也顺便认识几个同路的新同学", trait: "social", score: 2 }
    ]
  },
  {
    id: "dormitory",
    place: "宿舍区",
    tag: "你的基地",
    title: "刚进宿舍，你最想先完成哪件事？",
    scene: "宿舍门打开，床位、书桌和室友的行李都在等待你安排。",
    options: [
      { text: "整理床铺和桌面，把生活区域快速安顿下来", trait: "stability", score: 2 },
      { text: "和室友聊聊作息、家乡和未来几天的安排", trait: "social", score: 2 },
      { text: "先探索楼下设施，找到洗衣房、热水和快递点", trait: "explore", score: 2 }
    ]
  },
  {
    id: "library",
    place: "图书馆",
    tag: "学习力",
    title: "你第一次走进图书馆，会先做什么？",
    scene: "开学第一周，你路过图书馆，发现里面安静又开阔。",
    options: [
      { text: "先找一个靠窗位置，规划本周学习安排", trait: "plan", score: 2 },
      { text: "随便逛逛，看看有哪些感兴趣的书", trait: "explore", score: 2 },
      { text: "拍照发给朋友，约下次一起来", trait: "social", score: 2 }
    ]
  },
  {
    id: "canteen-1",
    place: "一食堂",
    tag: "生活补给",
    title: "第一顿校园饭，你会怎么选？",
    scene: "一食堂窗口很多，空气里有热汤、米饭和新生活的烟火气。",
    options: [
      { text: "选择排队最短的窗口，先高效解决吃饭问题", trait: "efficiency", score: 2 },
      { text: "寻找同学推荐的招牌窗口，给自己一点仪式感", trait: "explore", score: 2 },
      { text: "问问旁边同学哪家好吃，也许能顺便拼桌", trait: "social", score: 2 }
    ]
  },
  {
    id: "stadium",
    place: "体育场",
    tag: "活力区",
    title: "傍晚路过体育场，你会被什么吸引？",
    scene: "夕阳落在跑道上，有人在跑步，也有人坐在看台聊天。",
    options: [
      { text: "加入慢跑，给大学生活设定一个运动起点", trait: "energy", score: 2 },
      { text: "坐一会儿观察校园日常，慢慢熟悉这里的节奏", trait: "observe", score: 2 },
      { text: "约同学一起散步，把运动变成社交开场", trait: "social", score: 2 }
    ]
  },
  {
    id: "activity-center",
    place: "学生活动中心",
    tag: "社交机会",
    title: "社团招新海报铺满墙面，你会怎么行动？",
    scene: "学生活动中心门口热闹起来，各种社团摊位正在招呼新生。",
    options: [
      { text: "先列出最感兴趣的三个社团，再逐个了解", trait: "plan", score: 2 },
      { text: "被哪个摊位吸引就先去聊聊，保持开放感", trait: "explore", score: 2 },
      { text: "跟着室友一起逛，听听大家的选择和建议", trait: "social", score: 2 }
    ]
  },
  {
    id: "life-service",
    place: "学生生活服务中心",
    tag: "生活服务",
    title: "遇到校园卡和生活问题时，你会怎么处理？",
    scene: "开学事务不少，学生生活服务中心门口已经有人排队咨询。",
    options: [
      { text: "提前整理问题清单，一次性问清楚", trait: "plan", score: 2 },
      { text: "先查看指引牌和服务窗口，自己摸清办理流程", trait: "independent", score: 2 },
      { text: "和排队同学交换信息，互相提醒需要的材料", trait: "social", score: 2 }
    ]
  },
  {
    id: "data-center",
    place: "信息与数据中心",
    tag: "数字校园入口",
    title: "面对校园系统和网络账号，你会先做什么？",
    scene: "课程系统、校园网和账号绑定，都在开学第一周陆续出现。",
    options: [
      { text: "按清单完成账号、网络和课表同步", trait: "efficiency", score: 2 },
      { text: "研究各个平台功能，看看哪些能提高效率", trait: "explore", score: 2 },
      { text: "把配置方法分享给同学，顺手建立互助群", trait: "social", score: 2 }
    ]
  }
];
