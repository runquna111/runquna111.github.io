/**
 * 评分引擎：计算维度得分并判定人格
 * 来源: whatislove/utils/scorer.js
 */

/** 将原始总分归一化到 0-100 */
function normalizeScore(score, min, max) {
  return Math.round(((score - min) / (max - min)) * 100);
}

/** 将 0-100 分数映射为 高/中/低 档位 */
function toLevel(score) {
  if (score >= 61) return 'high';
  if (score >= 41) return 'mid';
  return 'low';
}

/** 获取题目维度信息 */
function getQuestionDimById(id) {
  const dims = {
    1:'D1',2:'D1',3:'D1',4:'D1',5:'D1',
    6:'D2',7:'D2',8:'D2',9:'D2',10:'D2',11:'D2',12:'D2',
    13:'D3',14:'D3',15:'D3',16:'D3',17:'D3',18:'D3',19:'D3',20:'D3'
  };
  return dims[id] || null;
}

/** 解决同档位冲突人格 */
function resolveConflict(candidates, answers) {
  const names = candidates.map(c => c.id);

  // 守护者 vs 试探者 (both low-low-high)
  if (names.includes('guardian') && names.includes('tester')) {
    const q4 = answers.find(a => a.questionId === 4);
    const q14 = answers.find(a => a.questionId === 14);
    if (q4 && q4.score <= -1) return candidates.find(c => c.id === 'guardian');
    if (q14 && q14.score >= 1) return candidates.find(c => c.id === 'tester');
    return candidates.find(c => c.id === 'guardian');
  }

  // 冒险家 vs 玩伴型 (both high-low-low)
  if (names.includes('adventurer') && names.includes('playmate')) {
    const q5 = answers.find(a => a.questionId === 5);
    if (q5 && q5.score >= 1) return candidates.find(c => c.id === 'adventurer');
    return candidates.find(c => c.id === 'playmate');
  }

  return candidates[0];
}

/** 模糊匹配 */
function fuzzyMatch(d1, d2, d3, answers) {
  const levelDist = { high: 3, mid: 2, low: 1 };
  let best = null;
  let bestDist = Infinity;

  LOVE_PERSONALITIES.forEach(p => {
    const dist =
      Math.abs(levelDist[p.d1] - levelDist[d1]) +
      Math.abs(levelDist[p.d2] - levelDist[d2]) +
      Math.abs(levelDist[p.d3] - levelDist[d3]);
    if (dist < bestDist) {
      bestDist = dist;
      best = p;
    }
  });

  if (best) {
    const sameDistance = LOVE_PERSONALITIES.filter(p => {
      const d = Math.abs(levelDist[p.d1] - levelDist[d1]) +
                Math.abs(levelDist[p.d2] - levelDist[d2]) +
                Math.abs(levelDist[p.d3] - levelDist[d3]);
      return d === bestDist;
    });
    if (sameDistance.length > 1) {
      const resolved = resolveConflict(sameDistance, answers);
      if (resolved) return resolved;
    }
  }

  return best;
}

/** 根据档次匹配人格 */
function matchPersonality(d1, d2, d3, answers) {
  const candidates = LOVE_PERSONALITIES.filter(
    p => p.d1 === d1 && p.d2 === d2 && p.d3 === d3
  );

  if (candidates.length === 1) return candidates[0];
  if (candidates.length > 1) return resolveConflict(candidates, answers);

  return fuzzyMatch(d1, d2, d3, answers);
}

/**
 * 根据用户答题记录计算人格
 * @param {Array} answers - [{ questionId, choice, score }]
 * @returns {{ personality, dimensions, rawSums }}
 */
function calculateResult(answers) {
  // 按维度求和
  const sums = { D1: 0, D2: 0, D3: 0 };
  answers.forEach(a => {
    const dim = getQuestionDimById(a.questionId);
    if (dim) sums[dim] += a.score;
  });

  // 归一化
  const d1Score = normalizeScore(sums.D1, -15, 15);
  const d2Score = normalizeScore(sums.D2, -21, 21);
  const d3Score = normalizeScore(sums.D3, -24, 24);

  const d1Level = toLevel(d1Score);
  const d2Level = toLevel(d2Score);
  const d3Level = toLevel(d3Score);

  const matched = matchPersonality(d1Level, d2Level, d3Level, answers);

  return {
    personality: matched,
    dimensions: {
      d1: { score: d1Score, level: d1Level },
      d2: { score: d2Score, level: d2Level },
      d3: { score: d3Score, level: d3Level }
    },
    rawSums: sums
  };
}
