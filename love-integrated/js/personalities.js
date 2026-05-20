/**
 * 12种恋爱人格完整档案
 * D1=情感表达 D2=冲突处理 D3=关系期待
 * 分值档位: 低(0-40) 中(41-60) 高(61-100)
 * 来源: whatislove/utils/personalities.js
 */
const LOVE_PERSONALITIES = [
  {
    id: 'guardian',
    name: '守护者',
    d1: 'low', d2: 'low', d3: 'high',
    emoji: '🐕',
    animal: '金毛犬',
    keywords: ['忠诚的行动派', '细节守护者', '爱你在心口难开'],
    profile: '忠诚、负责、重视承诺，用行动而非语言表达爱',
    inLove: '会为你做早餐、修电脑、接下班；生气时沉默而非争吵；记得住所有重要日子',
    advice: '学会用语言表达情感，偶尔说"我爱你"会让对方更安心；不要把所有情绪都藏在心里',
    bestMatch: '追光者、冒险家'
  },
  {
    id: 'adventurer',
    name: '冒险家',
    d1: 'high', d2: 'low', d3: 'low',
    emoji: '🦅',
    animal: '鹰',
    keywords: ['自由不羁', '惊喜制造机', '活在当下'],
    profile: '热爱新鲜体验，追求刺激与自由，恋爱充满惊喜',
    inLove: '临时决定去旅行，凌晨带你去看日出；浪漫有创意，但可能忘记纪念日',
    advice: '学会承担责任，不是所有问题都能用"下一个惊喜"解决；给伴侣稳定的安全感',
    bestMatch: '治愈者、独立旅人'
  },
  {
    id: 'healer',
    name: '治愈者',
    d1: 'high', d2: 'high', d3: 'high',
    emoji: '🐱',
    animal: '布偶猫',
    keywords: ['温柔共情', '情绪避风港', '高情商'],
    profile: '温柔共情，善于倾听，能提供极高的情绪价值',
    inLove: '你哭时陪你哭，你生气时耐心哄；高情商能化解矛盾，但很少提自己的委屈',
    advice: '不要过度牺牲自己，学会表达自己的需求；你的温柔值得被同样温柔对待',
    bestMatch: '守护者、理想主义者'
  },
  {
    id: 'architect',
    name: '理性建筑师',
    d1: 'low', d2: 'high', d3: 'mid',
    emoji: '🦉',
    animal: '猫头鹰',
    keywords: ['逻辑至上', '规划型恋人', '实用主义'],
    profile: '逻辑优先，理性分析感情问题，是规划型恋人',
    inLove: '吵架时列123点分析问题，送你实用礼物而非鲜花；对感情有长期规划',
    advice: '感情不是数学题，偶尔的感性浪漫会让关系更温暖；学会"不讲道理"地哄人',
    bestMatch: '治愈者、追光者'
  },
  {
    id: 'lightchaser',
    name: '追光者',
    d1: 'high', d2: 'low', d3: 'high',
    emoji: '🦋',
    animal: '蝴蝶',
    keywords: ['热情主动', '为爱全力以赴', '眼里只有你'],
    profile: '热情主动，爱就全力以赴，眼里只有对方',
    inLove: '秒回消息，朋友圈全是对方；让伴侣感受到被强烈需要，但对方没回复会焦虑',
    advice: '爱情是锦上添花，不是雪中送炭；学会爱自己，才能更好地爱别人',
    bestMatch: '守护者、稳重山峦'
  },
  {
    id: 'solotraveler',
    name: '独立旅人',
    d1: 'low', d2: 'low', d3: 'low',
    emoji: '🐺',
    animal: '狼',
    keywords: ['高度独立', '情绪稳定', '不粘人'],
    profile: '高度自我独立，恋爱只是生活的一部分',
    inLove: '可以一周不见面，但见面时很投入；不查岗不翻手机，情绪稳定不粘人',
    advice: '适当表达依赖不是软弱，偶尔的"需要你"会让对方更有安全感',
    bestMatch: '冒险家、稳重山峦'
  },
  {
    id: 'romanticpoet',
    name: '浪漫诗人',
    d1: 'high', d2: 'low', d3: 'mid',
    emoji: '🦢',
    animal: '天鹅',
    keywords: ['感性细腻', '灵魂共鸣', '仪式感满分'],
    profile: '感性细腻，爱用文字/艺术表达，追求灵魂共鸣',
    inLove: '写情诗、做手帐、深夜小作文；极致的浪漫体验，但会因为一句话难过一整天',
    advice: '感情需要落地，浪漫之外也要关注现实；学会管理情绪，不要被情绪淹没',
    bestMatch: '守护者、治愈者'
  },
  {
    id: 'controller',
    name: '掌控者',
    d1: 'high', d2: 'high', d3: 'mid',
    emoji: '🦁',
    animal: '狮子',
    keywords: ['主导关系', '保护欲强', '有担当'],
    profile: '主导关系，喜欢安排一切，保护欲强',
    inLove: '安排约会行程、替你做决定；有担当能拿主意，但不喜欢你单独见异性朋友',
    advice: '爱是引导不是控制，尊重对方的独立人格；学会放手，信任是最高级的保护',
    bestMatch: '追光者、治愈者'
  },
  {
    id: 'tester',
    name: '试探者',
    d1: 'low', d2: 'low', d3: 'high',
    emoji: '🐕',
    animal: '柯基犬',
    keywords: ['缺乏安全感', '反复确认', '敏感细腻'],
    profile: '缺乏安全感，反复确认对方是否爱自己',
    inLove: '发"没事"其实有事，拉黑又拉回；敏感细腻，但容易作、冷战、说反话',
    advice: '直接表达需求比试探更有效；你值得被爱，不需要反复证明',
    bestMatch: '守护者、追光者'
  },
  {
    id: 'idealist',
    name: '理想主义者',
    d1: 'low', d2: 'high', d3: 'high',
    emoji: '🦚',
    animal: '孔雀',
    keywords: ['完美主义', '不愿将就', '精神洁癖'],
    profile: '对爱情有完美想象，不愿将就',
    inLove: '心中有一套"完美伴侣标准"；忠诚专一，但容易失望，经常思考"我们合不合适"',
    advice: '没有人是完美的，爱情需要包容和磨合；珍惜眼前人，而不是想象中的完美模板',
    bestMatch: '冒险家、理性建筑师'
  },
  {
    id: 'playmate',
    name: '玩伴型',
    d1: 'high', d2: 'low', d3: 'low',
    emoji: '🐕',
    animal: '柴犬',
    keywords: ['轻松愉快', '快乐优先', '不制造压力'],
    profile: '恋爱像好朋友，轻松愉快，回避深度冲突',
    inLove: '一起打游戏、看剧、吃吃喝喝；好相处不制造压力，但很少聊"我们的未来"',
    advice: '感情也需要深度对话，逃避解决不了问题；偶尔的严肃是对关系的负责',
    bestMatch: '冒险家、治愈者'
  },
  {
    id: 'steadfast',
    name: '稳重山峦',
    d1: 'low', d2: 'high', d3: 'low',
    emoji: '🐘',
    animal: '大象',
    keywords: ['情绪稳定', '波澜不惊', '安全感满分'],
    profile: '情绪极其稳定，泰山崩于前而色不变',
    inLove: '你发火他不吵，你说分手他问"你确定吗"；安全感满分，但偶尔显得无趣',
    advice: '情绪稳定是优点，但适当的情绪回应能让对方感受到被在乎',
    bestMatch: '试探者、浪漫诗人'
  }
];
