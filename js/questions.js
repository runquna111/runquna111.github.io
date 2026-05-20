/**
 * 20道恋爱人格测试题目
 * 维度: D1=情感表达(1-5) D2=冲突处理(6-12) D3=关系期待(13-20)
 * 来源: whatislove/utils/questions.js
 */
const LOVE_TEST_QUESTIONS = [
  // ===== D1: 情感表达 (5题) =====
  {
    id: 1, dimension: 'D1',
    title: '和喜欢的人聊天时，你更倾向于：',
    options: [
      { label: 'A', text: '主动发消息，直接表达想念', score: 3 },
      { label: 'B', text: '找话题自然聊天，偶尔暗示', score: 1 },
      { label: 'C', text: '等对方主动，不太会表达', score: -1 },
      { label: 'D', text: '几乎不主动，觉得对方懂就行', score: -3 }
    ]
  },
  {
    id: 2, dimension: 'D1',
    title: '在朋友圈/社交媒体上，你会发恋爱相关内容吗？',
    options: [
      { label: 'A', text: '经常发，恨不得全世界知道', score: 3 },
      { label: 'B', text: '偶尔发，重要日子会发', score: 1 },
      { label: 'C', text: '很少发，觉得私事没必要', score: -1 },
      { label: 'D', text: '从不发，完全保密', score: -3 }
    ]
  },
  {
    id: 3, dimension: 'D1',
    title: '对方问你"想我了吗"，你会怎么回答？',
    options: [
      { label: 'A', text: '"超级想！每天都想"', score: 3 },
      { label: 'B', text: '"想啊"', score: 1 },
      { label: 'C', text: '"还行吧"', score: -1 },
      { label: 'D', text: '转移话题或只回一个表情', score: -3 }
    ]
  },
  {
    id: 4, dimension: 'D1',
    title: '你对"我爱你"这三个字的态度是：',
    options: [
      { label: 'A', text: '想说就说，每天都说', score: 3 },
      { label: 'B', text: '重要时刻会说', score: 1 },
      { label: 'C', text: '很难说出口，用行动代替', score: -1 },
      { label: 'D', text: '几乎不说，觉得肉麻', score: -3 }
    ]
  },
  {
    id: 5, dimension: 'D1',
    title: '约会时，你更喜欢：',
    options: [
      { label: 'A', text: '全程黏在一起，牵手拥抱不断', score: 3 },
      { label: 'B', text: '自然亲密，不过度', score: 1 },
      { label: 'C', text: '保持一定距离，有个人空间', score: -1 },
      { label: 'D', text: '像朋友一样相处就好', score: -3 }
    ]
  },
  // ===== D2: 冲突处理 (7题) =====
  {
    id: 6, dimension: 'D2',
    title: '和伴侣吵架时，你的第一反应是：',
    options: [
      { label: 'A', text: '当场沟通，把话说清楚', score: 3 },
      { label: 'B', text: '冷静一下再谈', score: 1 },
      { label: 'C', text: '不想吵，先回避', score: -1 },
      { label: 'D', text: '冷战，等对方先低头', score: -3 }
    ]
  },
  {
    id: 7, dimension: 'D2',
    title: '对方做了一件让你很不舒服的事，你会：',
    options: [
      { label: 'A', text: '马上说出来，表达真实感受', score: 3 },
      { label: 'B', text: '找合适时机委婉提出', score: 1 },
      { label: 'C', text: '忍着不说，但心里不舒服', score: -1 },
      { label: 'D', text: '用冷淡或阴阳怪气暗示', score: -3 }
    ]
  },
  {
    id: 8, dimension: 'D2',
    title: '你觉得恋爱中"讲道理"重要吗？',
    options: [
      { label: 'A', text: '非常重要，道理讲清才能解决问题', score: 3 },
      { label: 'B', text: '重要，但也要照顾情绪', score: 1 },
      { label: 'C', text: '不太重要，感情里没有对错', score: -1 },
      { label: 'D', text: '完全不重要，哄好就行', score: -3 }
    ]
  },
  {
    id: 9, dimension: 'D2',
    title: '伴侣生气不理你时，你会：',
    options: [
      { label: 'A', text: '主动沟通，问清楚原因', score: 3 },
      { label: 'B', text: '给彼此空间，等对方冷静', score: 1 },
      { label: 'C', text: '也生气，看谁先忍不住', score: -1 },
      { label: 'D', text: '直接不管，等对方自己好', score: -3 }
    ]
  },
  {
    id: 10, dimension: 'D2',
    title: '你们因为小事争执不下，你会：',
    options: [
      { label: 'A', text: '理性分析，找折中方案', score: 3 },
      { label: 'B', text: '妥协让步，不想继续吵', score: 1 },
      { label: 'C', text: '坚持自己，不轻易让步', score: -1 },
      { label: 'D', text: '冷处理，当没发生过', score: -3 }
    ]
  },
  {
    id: 11, dimension: 'D2',
    title: '你如何看待"翻旧账"这件事？',
    options: [
      { label: 'A', text: '不会翻，每次吵架只解决当下问题', score: 3 },
      { label: 'B', text: '偶尔会提，但不会纠缠', score: 1 },
      { label: 'C', text: '情绪上头时会翻', score: -1 },
      { label: 'D', text: '经常翻，因为问题没真正解决过', score: -3 }
    ]
  },
  {
    id: 12, dimension: 'D2',
    title: '吵架后，你们一般多久和好？',
    options: [
      { label: 'A', text: '当天就和好，不隔夜', score: 3 },
      { label: 'B', text: '1-2天内和好', score: 1 },
      { label: 'C', text: '3-5天冷战后和好', score: -1 },
      { label: 'D', text: '一周以上，甚至更久', score: -3 }
    ]
  },
  // ===== D3: 关系期待 (8题) =====
  {
    id: 13, dimension: 'D3',
    title: '你理想中的恋爱见面频率是：',
    options: [
      { label: 'A', text: '每天都要见', score: 3 },
      { label: 'B', text: '每周3-5次', score: 1 },
      { label: 'C', text: '每周1-2次', score: -1 },
      { label: 'D', text: '随缘，不见面也没关系', score: -3 }
    ]
  },
  {
    id: 14, dimension: 'D3',
    title: '对方没有及时回消息，你会：',
    options: [
      { label: 'A', text: '很焦虑，会一直看手机', score: 3 },
      { label: 'B', text: '有点在意，但不会催', score: 1 },
      { label: 'C', text: '不太在意，忙完就会回', score: -1 },
      { label: 'D', text: '完全不在意，回不回都行', score: -3 }
    ]
  },
  {
    id: 15, dimension: 'D3',
    title: '你希望伴侣和你的朋友/家人：',
    options: [
      { label: 'A', text: '完全融入，像一家人', score: 3 },
      { label: 'B', text: '认识并偶尔一起活动', score: 1 },
      { label: 'C', text: '保持礼貌距离即可', score: -1 },
      { label: 'D', text: '互不干涉最好', score: -3 }
    ]
  },
  {
    id: 16, dimension: 'D3',
    title: '你如何看待恋爱中的"个人空间"？',
    options: [
      { label: 'A', text: '不需要，想和对方分享一切', score: 3 },
      { label: 'B', text: '需要一些，但不多', score: 1 },
      { label: 'C', text: '很重要，各自有独立生活', score: -1 },
      { label: 'D', text: '非常重要，不能被干涉', score: -3 }
    ]
  },
  {
    id: 17, dimension: 'D3',
    title: '你对"查手机"的态度是：',
    options: [
      { label: 'A', text: '随便看，没有秘密', score: 3 },
      { label: 'B', text: '可以看，但最好提前说', score: 1 },
      { label: 'C', text: '不太愿意，觉得不被信任', score: -1 },
      { label: 'D', text: '坚决不行，是隐私', score: -3 }
    ]
  },
  {
    id: 18, dimension: 'D3',
    title: '如果你要去另一个城市发展，你会：',
    options: [
      { label: 'A', text: '希望对方跟我一起去', score: 3 },
      { label: 'B', text: '尝试异地恋，努力维系', score: 1 },
      { label: 'C', text: '顺其自然，能走多远走多远', score: -1 },
      { label: 'D', text: '直接分手，不接受异地', score: -3 }
    ]
  },
  {
    id: 19, dimension: 'D3',
    title: '你更认同哪种恋爱状态？',
    options: [
      { label: 'A', text: '两个人像连体婴，什么都一起做', score: 3 },
      { label: 'B', text: '大部分时间在一起，各自有少量爱好', score: 1 },
      { label: 'C', text: '各自有独立社交圈，定期见面', score: -1 },
      { label: 'D', text: '"周末情侣"模式最好', score: -3 }
    ]
  },
  {
    id: 20, dimension: 'D3',
    title: '你想象中30岁的恋爱关系是：',
    options: [
      { label: 'A', text: '已婚且高度融合，对方就是全世界', score: 3 },
      { label: 'B', text: '稳定关系，共同规划未来', score: 1 },
      { label: 'C', text: '各自独立但互相支持', score: -1 },
      { label: 'D', text: '不一定要结婚，保持自由', score: -3 }
    ]
  }
];
