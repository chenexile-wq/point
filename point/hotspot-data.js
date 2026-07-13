// x/y are percentages relative to the visible campus-map image.
// Fine-tune these numbers after comparing against the final rendered map.
window.HOTSPOT_DATA = [
  {
    id: "gate-1",
    name: "1号门",
    tag: "入校起点",
    description: "从这里开始，把陌生的校园变成自己的日常地图。",
    tip: "第一天先记住校门到宿舍、食堂和教学区的路线。",
    x: 14,
    y: 79,
    core: true
  },
  {
    id: "dormitory",
    name: "宿舍区",
    tag: "你的基地",
    description: "整理生活节奏，也是在给大学生活搭建第一个据点。",
    tip: "尽早确认快递点、热水、洗衣和门禁时间。",
    x: 34,
    y: 64,
    core: true
  },
  {
    id: "library",
    name: "图书馆",
    tag: "学习力",
    description: "适合在第一周找到自己的固定学习地点。",
    tip: "挑一个安静座位，给未来的复习周留一条退路。",
    x: 62,
    y: 35,
    core: true
  },
  {
    id: "canteen-1",
    name: "一食堂",
    tag: "生活补给",
    description: "熟悉窗口和高峰时间，校园幸福感会提升很快。",
    tip: "错峰吃饭，顺手收藏两三个稳定菜单。",
    x: 47,
    y: 55,
    core: true
  },
  {
    id: "stadium",
    name: "体育场",
    tag: "活力区",
    description: "跑步、散步、看比赛，都能帮你快速融入校园节奏。",
    tip: "给自己固定一个运动时段，比豪言壮语更有用。",
    x: 75,
    y: 67,
    core: false
  },
  {
    id: "activity-center",
    name: "学生活动中心",
    tag: "社交机会",
    description: "社团、讲座和活动从这里伸出很多条支线。",
    tip: "先参加两场开放活动，再决定长期投入哪个社团。",
    x: 56,
    y: 73,
    core: false
  },
  {
    id: "life-service",
    name: "学生生活服务中心",
    tag: "生活服务",
    description: "处理校园卡、咨询和生活事务时，这里会很常用。",
    tip: "把常用服务时间拍照保存，开学周能少跑冤枉路。",
    x: 39,
    y: 43,
    core: false
  },
  {
    id: "data-center",
    name: "信息与数据中心",
    tag: "数字校园入口",
    description: "校园网络、账号和数字服务，是新生开局的重要入口。",
    tip: "先完成账号绑定和网络配置，后面的课程系统会顺很多。",
    x: 69,
    y: 49,
    core: false
  }
];
