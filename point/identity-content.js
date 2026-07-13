// 身份内容层：保留 identity id，只替换展示名称、梗文案、标签和分享文案。
window.IDENTITY_CONTENT = {
  nightExplorer: {
    displayName: "地图已读乱走者",
    memeLine: "路线不一定对，气势一定到位。",
    tags: ["探索欲拉满", "导航仅供参考", "路线全靠缘分"],
    description: "你不是迷路，只是在测试校园道路的全部可能性。别人从宿舍到教学楼走最短路线，你可能顺便解锁食堂、体育场和一条没有名字的小路。",
    shareQuote: "地图已读，路线随缘。",
    hiddenTitles: []
  },
  steadyBuilder: {
    displayName: "宿舍固定资产",
    memeLine: "不是不出门，是基地还没建设完。",
    tags: ["基地建设", "生活秩序", "稳定发育"],
    description: "别人还在校园里乱跑，你已经知道插座在哪里、快递怎么拿、哪家外卖可以送到楼下。宿舍基础，生活品质不基础。",
    shareQuote: "只要宿舍够舒服，大学哪里都是远方。",
    hiddenTitles: []
  },
  socialConnector: {
    displayName: "新生群情绪价值供应商",
    memeLine: "人还没到校，群已经混熟了。",
    tags: ["群聊常驻", "人脉加载", "消息灵通"],
    description: "你可能还没记住教学楼在哪里，但已经知道谁和谁是室友、哪个群最活跃、明天几点集合。你不是在聊天，你是在搭建校园信息网络。",
    shareQuote: "有问题可以问我，虽然我也不一定知道。",
    hiddenTitles: []
  },
  goalDriver: {
    displayName: "DDL提前批选手",
    memeLine: "大学还没开始，计划已经排到期末。",
    tags: ["计划拉满", "执行稳定", "通知已分类"],
    description: "别人还在问什么时候上课，你已经建立课表、任务清单和颜色分类。练习基础，提前准备不基础。",
    shareQuote: "DDL还没来，但我已经开始焦虑了。",
    hiddenTitles: []
  },
  quietObserver: {
    displayName: "已读潜水观察员",
    memeLine: "群里一句不说，局势全部掌握。",
    tags: ["静音模式", "全局观察", "谨慎加载"],
    description: "群里看起来没有你，但每条消息你都知道。你习惯先观察规则、人物和环境，再选择最合适的进入方式。",
    shareQuote: "不是没看到，只是在组织语言。",
    hiddenTitles: []
  },
  improvChallenger: {
    displayName: "我先冲了再说者",
    memeLine: "计划是什么？走两步自然就知道了。",
    tags: ["即兴发挥", "临场解决", "如何呢又能怎"],
    description: "计划可能没有，问题总能解决。材料忘带了现场补，路线走错了顺便探索，任务突然变化也能继续推进。",
    shareQuote: "我去都去了，先通关再说。",
    hiddenTitles: []
  }
};

window.IDENTITY_NAME_ALIASES = Object.fromEntries(
  Object.entries(window.IDENTITY_CONTENT).map(([id, profile]) => [id, profile.displayName])
);

window.HIDDEN_TITLE_RULES = {
  spaceExploration: "空间探索力",
  socialStarter: "社交启动力",
  goalPlanning: "目标规划力",
  budgetControl: "预算控制力",
  independentAdaptation: "独立适应力"
};

function normalizeScoreObject(scores) {
  const defaults = {
    spaceExploration: 0,
    socialStarter: 0,
    goalPlanning: 0,
    budgetControl: 0,
    independentAdaptation: 0
  };
  return Object.fromEntries(
    Object.entries(defaults).map(([key, value]) => [key, Number(scores && scores[key]) || value])
  );
}

function getTopDimension(scores) {
  return Object.entries(scores).reduce((top, item) => item[1] > top[1] ? item : top);
}

// 根据五维标准化分数生成隐藏称号。优先级按产品文案要求固定，不影响身份匹配公式。
window.generateHiddenTitle = function generateHiddenTitle(rawScores) {
  const scores = normalizeScoreObject(rawScores);
  const values = Object.values(scores);
  const max = Math.max(...values);
  const min = Math.min(...values);
  const [topKey] = getTopDimension(scores);

  if (max - min <= 12) return "大学六边形半成品";

  const topAbilityTitles = {
    socialStarter: scores.socialStarter >= 85 ? "群聊永动机" : "",
    goalPlanning: scores.goalPlanning >= 85 ? "人形待办事项" : "",
    budgetControl: scores.budgetControl >= 85 ? "校园财政部部长" : "",
    independentAdaptation: scores.independentAdaptation >= 85 ? "能自己解决协会会长" : ""
  };
  if (topAbilityTitles[topKey]) return topAbilityTitles[topKey];

  if (scores.spaceExploration === max && scores.goalPlanning < 45) {
    return "卧槽我怎么走到这里了";
  }

  if (max < 50) return "正在加载大学生活……";
  return "大学生活试运行中";
};

window.enrichOpeningProfile = function enrichOpeningProfile(profile) {
  const identityId = profile.identityId || profile.id || "nightExplorer";
  const content = window.IDENTITY_CONTENT[identityId] || window.IDENTITY_CONTENT.nightExplorer;
  const dimensionScores = normalizeScoreObject(profile.dimensionScores || profile.scores || profile.standardScores);
  return {
    ...profile,
    identityId,
    displayName: content.displayName,
    memeLine: content.memeLine,
    tags: content.tags.slice(),
    description: content.description,
    shareQuote: content.shareQuote,
    hiddenTitles: content.hiddenTitles.slice(),
    hiddenTitle: profile.hiddenTitle || window.generateHiddenTitle(dimensionScores),
    dimensionScores
  };
};
