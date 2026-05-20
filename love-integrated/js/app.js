/**
 * 恋爱铃 LoveBell - 整合版 H5（左右滑动版）
 * 页面顺序：注册(1) → 登录(2) → 绑定(3) → 主页(4) → 心动铃(5) → 悄悄话(6) → 纪念日(7) → 恋爱测试(8)
 */

// ============================================================
// Global App State
// ============================================================
const App = {
  currentUser: null,
  currentPanel: 1,
  totalPanels: 8,
  loggedInPanels: [3,4,5,6,7,8],
  testAnswers: [],
  testPersonality: null,
  testDimensions: null,

  init() {
    const saved = localStorage.getItem('lovebell_user');
    if (saved) {
      try { this.currentUser = JSON.parse(saved); } catch(e) { this.currentUser = null; }
    }
    if (!localStorage.getItem('love_start_date')) {
      localStorage.setItem('love_start_date', '2024-01-01');
    }
  },

  login(userData) {
    this.currentUser = {
      id: 'user_' + Date.now(),
      nickName: userData.nickName || '亲爱的',
      avatarUrl: userData.avatarUrl || '',
      signature: userData.signature || '记录我们的美好时光',
      createdAt: Date.now()
    };
    localStorage.setItem('lovebell_user', JSON.stringify(this.currentUser));
  },

  register(userData) {
    this.currentUser = {
      id: 'user_' + Date.now(),
      nickName: userData.nickName,
      avatarUrl: '',
      signature: userData.signature || '记录我们的美好时光',
      createdAt: Date.now()
    };
    localStorage.setItem('lovebell_user', JSON.stringify(this.currentUser));
  },

  logout() {
    this.currentUser = null;
    localStorage.removeItem('lovebell_user');
  },

  isLoggedIn() { return !!this.currentUser; },

  resetTest() {
    this.testAnswers = [];
    this.testPersonality = null;
    this.testDimensions = null;
  }
};

// ============================================================
// Utilities
// ============================================================
function showToast(msg) {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(t._tid);
  t._tid = setTimeout(() => t.classList.remove('show'), 1800);
}

function showModal(title, content, confirmText, cancelText, onConfirm, onCancel) {
  const o = document.getElementById('modalOverlay');
  document.getElementById('modalTitle').textContent = title || '提示';
  document.getElementById('modalContent').textContent = content || '';
  const c = document.getElementById('modalConfirmBtn');
  const x = document.getElementById('modalCancelBtn');
  c.textContent = confirmText || '确定';
  c.style.display = 'block';
  x.textContent = cancelText || '取消';
  if (!cancelText) x.style.display = 'none'; else x.style.display = 'block';
  o.classList.add('show');
  c.onclick = () => { o.classList.remove('show'); if (onConfirm) onConfirm(); };
  x.onclick = () => { o.classList.remove('show'); if (onCancel) onCancel(); };
}

function escapeHtml(t) {
  const d = document.createElement('div');
  d.textContent = t;
  return d.innerHTML;
}

function fmtTime(d) {
  return d.getHours().toString().padStart(2,'0') + ':' + d.getMinutes().toString().padStart(2,'0');
}
function fmtDateShort(d) {
  return (d.getMonth()+1).toString().padStart(2,'0') + '-' + d.getDate().toString().padStart(2,'0');
}
function fmtDateFull(d) {
  return d.getFullYear() + '-' + (d.getMonth()+1).toString().padStart(2,'0') + '-' + d.getDate().toString().padStart(2,'0');
}

// ============================================================
// Panel Navigation (swipe)
// ============================================================
const swipeContainer = document.getElementById('swipeContainer');
const dotIndicator = document.getElementById('dotIndicator');

function updateDots(activeIndex) {
  let visiblePanels;
  if (App.isLoggedIn()) {
    visiblePanels = [1,2,3,4,5,6,7,8];
  } else {
    visiblePanels = [1,2];
  }
  App.currentPanel = activeIndex;
  dotIndicator.innerHTML = visiblePanels.map(i =>
    '<span class="dot' + (i === activeIndex ? ' active' : '') + '"></span>'
  ).join('');
}

function goToPanel(num) {
  if (!App.isLoggedIn() && num > 2) {
    showToast('请先登录');
    goToPanel(2);
    return;
  }

  const panel = document.querySelector('[data-panel="' + num + '"]');
  if (panel) {
    swipeContainer.scrollTo({ left: panel.offsetLeft, behavior: 'smooth' });
  }

  // Refresh panel data
  setTimeout(() => {
    switch(num) {
      case 3: renderBindingPage(); break;
      case 4: renderHomePage(); break;
      case 5: renderHeartbellPage(); break;
      case 6: renderWhispersPage(); break;
      case 7: renderAnniversaryPage(); break;
    }
  }, 300);
}

function scrollToPanel(num) {
  const panel = document.querySelector('[data-panel="' + num + '"]');
  if (panel) {
    swipeContainer.scrollTo({ left: panel.offsetLeft, behavior: 'auto' });
  }
}

// Track scroll position to update dots
let scrollDebounce;
swipeContainer.addEventListener('scroll', () => {
  clearTimeout(scrollDebounce);
  scrollDebounce = setTimeout(() => {
    const scrollLeft = swipeContainer.scrollLeft;
    const panelWidth = swipeContainer.clientWidth;
    const activeIndex = Math.round(scrollLeft / panelWidth) + 1;

    // If not logged in, clamp to panels 1-2
    if (!App.isLoggedIn() && activeIndex > 2) {
      return;
    }

    updateDots(activeIndex);
    App.currentPanel = activeIndex;

    // Refresh data when landing on a panel
    switch(activeIndex) {
      case 3: renderBindingPage(); break;
      case 4: renderHomePage(); break;
      case 5: renderHeartbellPage(); break;
      case 6: renderWhispersPage(); break;
      case 7: renderAnniversaryPage(); break;
    }
  }, 150);
});

// ============================================================
// Login / Register
// ============================================================
function handleRegister() {
  const nickName = document.getElementById('regNickname').value.trim();
  const signature = document.getElementById('regSignature').value.trim();
  if (!nickName) { showToast('请输入昵称'); return; }

  const users = JSON.parse(localStorage.getItem('lovebell_users') || '{}');
  if (users[nickName]) { showToast('该昵称已被注册'); return; }

  users[nickName] = { nickName, signature: signature || '记录我们的美好时光', avatarUrl: '' };
  localStorage.setItem('lovebell_users', JSON.stringify(users));
  App.register({ nickName, signature });
  showToast('注册成功');

  // After register, go to login panel briefly then show all panels
  document.getElementById('loginNickname').value = nickName;

  setTimeout(() => {
    updateAllPanels();
    goToPanel(3); // Go to binding after register
  }, 600);
}

function handleLogin() {
  const nickName = document.getElementById('loginNickname').value.trim();
  if (!nickName) { showToast('请输入昵称'); return; }

  const users = JSON.parse(localStorage.getItem('lovebell_users') || '{}');
  if (!users[nickName]) { showToast('用户不存在，请先注册'); return; }

  App.login(users[nickName]);
  showToast('登录成功');

  setTimeout(() => {
    updateAllPanels();
    // Check if already bound
    const binding = JSON.parse(localStorage.getItem('lovebell_binding') || 'null');
    if (binding && binding.status === 'bound') {
      goToPanel(4); // Home
    } else {
      goToPanel(3); // Binding
    }
  }, 600);
}

function handleLogout() {
  showModal('退出登录', '确定要退出登录吗？', '确定', '取消', () => {
    App.logout();
    showToast('已退出登录');
    updateAllPanels();
    setTimeout(() => goToPanel(2), 400);
  });
}

function updateAllPanels() {
  const loggedIn = App.isLoggedIn();
  document.querySelectorAll('.swipe-panel').forEach(p => {
    const num = parseInt(p.getAttribute('data-panel'));
    if (num <= 2) {
      p.style.display = loggedIn ? 'none' : '';
    } else {
      p.style.display = loggedIn ? '' : 'none';
    }
  });
  if (loggedIn) {
    updateDots(3);
  } else {
    updateDots(1);
  }
}

// ============================================================
// Home Page
// ============================================================
function renderHomePage() {
  const user = App.currentUser;
  if (!user) return;
  document.getElementById('homeNickname').textContent = user.nickName || '亲爱的';
  document.getElementById('homeSignature').textContent = user.signature || '记录我们的美好时光';
  document.getElementById('homeAvatar').textContent = (user.nickName || '亲')[0];
  calcLoveDays();
}

function calcLoveDays() {
  const startStr = localStorage.getItem('love_start_date') || '2024-01-01';
  document.getElementById('startDateInput').value = startStr;
  const start = new Date(startStr);
  const today = new Date();
  today.setHours(0,0,0,0);
  start.setHours(0,0,0,0);
  const days = Math.floor((today - start) / 86400000);
  document.getElementById('loveDays').textContent = days > 0 ? days : 0;
  document.getElementById('loveStartDate').textContent = '始于 ' + startStr;
}

function updateStartDate() {
  const d = document.getElementById('startDateInput').value;
  if (!d) return;
  localStorage.setItem('love_start_date', d);
  calcLoveDays();
  showToast('纪念日已更新');
}

// ============================================================
// Heartbell
// ============================================================
function renderHeartbellPage() {
  const todayKey = 'heartbell_' + fmtDateFull(new Date());
  document.getElementById('bellTodayCount').textContent = localStorage.getItem(todayKey) || '0';
  document.getElementById('bellTotalCount').textContent = localStorage.getItem('heartbell_total') || '0';
  const records = JSON.parse(localStorage.getItem('heartbell_records') || '[]');
  const list = document.getElementById('bellRecords');
  if (records.length === 0) {
    list.innerHTML = '<div class="empty-state"><span class="empty-icon">🌸</span><span class="empty-text">还没有心动记录哦~</span></div>';
  } else {
    list.innerHTML = records.slice(0,10).map(r =>
      '<div class="record-item"><span class="record-icon">💓</span><div class="record-content"><span class="record-text">'+escapeHtml(r.message)+'</span><span class="record-time">'+r.time+'</span></div></div>'
    ).join('');
  }
}

function ringBell() {
  const bell = document.getElementById('bellCircle');
  const r1 = document.getElementById('ripple1');
  const r2 = document.getElementById('ripple2');
  if (bell.classList.contains('ringing')) return;
  bell.classList.add('ringing');
  r1.classList.add('active');
  r2.classList.add('active');
  if (navigator.vibrate) navigator.vibrate(50);

  const todayKey = 'heartbell_' + fmtDateFull(new Date());
  const todayCount = (parseInt(localStorage.getItem(todayKey)||'0')) + 1;
  const totalCount = (parseInt(localStorage.getItem('heartbell_total')||'0')) + 1;
  const msgs = ['想你了，你在干嘛呢？','今天也要开心哦！','爱你哟~','突然很想见到你','你是我最重要的人','有你在真好','想和你一起看星星','你的笑容是我最大的幸福'];
  const records = JSON.parse(localStorage.getItem('heartbell_records')||'[]');
  records.unshift({ id: Date.now(), message: msgs[Math.floor(Math.random()*msgs.length)], time: fmtTime(new Date()) });
  localStorage.setItem(todayKey, todayCount.toString());
  localStorage.setItem('heartbell_total', totalCount.toString());
  localStorage.setItem('heartbell_records', JSON.stringify(records));
  renderHeartbellPage();
  showToast('心动信号已发送！');
  setTimeout(() => {
    bell.classList.remove('ringing');
    r1.classList.remove('active');
    r2.classList.remove('active');
  }, 1000);
}

// ============================================================
// Anniversary
// ============================================================
function renderAnniversaryPage() {
  let items = JSON.parse(localStorage.getItem('anniversaries')||'[]');
  const today = new Date(); today.setHours(0,0,0,0);
  items = items.map(it => {
    const d = new Date(it.date); d.setHours(0,0,0,0);
    const diff = Math.ceil((d - today) / 86400000);
    return { ...it, days: Math.abs(diff), isFuture: diff > 0, isToday: diff === 0 };
  });
  items.sort((a,b) => {
    if(a.isToday && !b.isToday) return -1;
    if(!a.isToday && b.isToday) return 1;
    if(a.isFuture && !b.isFuture) return -1;
    if(!a.isFuture && b.isFuture) return 1;
    return a.days - b.days;
  });
  const list = document.getElementById('anniversaryList');
  if (items.length === 0) {
    list.innerHTML = '<div class="empty-state"><span class="empty-icon">📅</span><span class="empty-text">还没有纪念日哦~</span></div>';
  } else {
    list.innerHTML = items.map(it => {
      let cls = 'anni-days-past', pre = '已经 ', suf = ' 天';
      if (it.isToday) { cls = 'anni-days-today'; pre = '🎉 今天'; suf = ''; }
      else if (it.isFuture) { cls = 'anni-days-future'; pre = '还有 '; suf = ' 天'; }
      return '<div class="anni-item"><div class="anni-info"><span class="anni-name">'+escapeHtml(it.name)+'</span><span class="anni-date">'+it.date+'</span></div><span class="anni-days '+cls+'">'+pre+it.days+suf+'</span><div class="anni-actions"><button class="anni-action-btn anni-edit-btn" onclick="editAnniversary(\''+it.id+'\')">✎</button><button class="anni-action-btn anni-delete-btn" onclick="deleteAnniversary(\''+it.id+'\')">✕</button></div></div>';
    }).join('');
  }
}

function showAddAnniversary() {
  document.getElementById('anniModalTitle').textContent = '添加纪念日';
  document.getElementById('anniId').value = '';
  document.getElementById('anniName').value = '';
  document.getElementById('anniDate').value = fmtDateFull(new Date());
  document.getElementById('anniModal').classList.add('show');
}
function editAnniversary(id) {
  const items = JSON.parse(localStorage.getItem('anniversaries')||'[]');
  const it = items.find(a => a.id.toString() === id.toString());
  if (it) {
    document.getElementById('anniModalTitle').textContent = '编辑纪念日';
    document.getElementById('anniId').value = it.id;
    document.getElementById('anniName').value = it.name;
    document.getElementById('anniDate').value = it.date;
    document.getElementById('anniModal').classList.add('show');
  }
}
function closeAnniModal() { document.getElementById('anniModal').classList.remove('show'); }
function saveAnniversary() {
  const id = document.getElementById('anniId').value;
  const name = document.getElementById('anniName').value.trim();
  const date = document.getElementById('anniDate').value;
  if (!name) { showToast('请输入纪念日名称'); return; }
  if (!date) { showToast('请选择日期'); return; }
  let items = JSON.parse(localStorage.getItem('anniversaries')||'[]');
  if (id) {
    const idx = items.findIndex(a => a.id.toString() === id.toString());
    if (idx !== -1) { items[idx].name = name; items[idx].date = date; }
  } else {
    items.push({ id: Date.now(), name, date });
  }
  localStorage.setItem('anniversaries', JSON.stringify(items));
  closeAnniModal();
  renderAnniversaryPage();
  showToast(id ? '修改成功' : '添加成功');
}
function deleteAnniversary(id) {
  showModal('确认删除', '确定要删除这个纪念日吗？', '删除', '取消', () => {
    let items = JSON.parse(localStorage.getItem('anniversaries')||'[]');
    items = items.filter(a => a.id.toString() !== id.toString());
    localStorage.setItem('anniversaries', JSON.stringify(items));
    renderAnniversaryPage();
    showToast('删除成功');
  });
}

// ============================================================
// Whispers
// ============================================================
function renderWhispersPage() {
  const whispers = JSON.parse(localStorage.getItem('whispers')||'[]');
  document.getElementById('whispersCount').textContent = '共 ' + whispers.length + ' 条';
  const list = document.getElementById('whispersList');
  if (whispers.length === 0) {
    list.innerHTML = '<div class="empty-state"><span class="empty-icon">💭</span><span class="empty-text">还没有悄悄话呢</span></div>';
  } else {
    list.innerHTML = whispers.map(w =>
      '<div class="whisper-item '+(w.isSelf?'self':'other')+'"><div class="whisper-avatar"><span>'+(w.isSelf?'我':'TA')+'</span></div><div class="whisper-content"><div class="whisper-bubble"><span class="whisper-text">'+escapeHtml(w.content)+'</span></div><div class="whisper-meta"><span class="whisper-time">'+w.time+'</span><span class="whisper-date">'+w.date+'</span></div></div></div>'
    ).join('');
  }
}
function onWhisperInput(e) {
  const len = e.target.value.length;
  document.getElementById('charCount').textContent = len + '/200';
  const btn = document.getElementById('sendWhisperBtn');
  if (len > 0) { btn.classList.add('active'); btn.disabled = false; }
  else { btn.classList.remove('active'); btn.disabled = true; }
}
function sendWhisper() {
  const ta = document.getElementById('whisperInput');
  const content = ta.value.trim();
  if (!content) { showToast('请输入内容'); return; }
  const now = new Date();
  const w = { id: Date.now(), content, isSelf: true, time: fmtTime(now), date: fmtDateShort(now) };
  const whispers = JSON.parse(localStorage.getItem('whispers')||'[]');
  whispers.unshift(w);
  localStorage.setItem('whispers', JSON.stringify(whispers));
  ta.value = '';
  document.getElementById('charCount').textContent = '0/200';
  document.getElementById('sendWhisperBtn').classList.remove('active');
  document.getElementById('sendWhisperBtn').disabled = true;
  renderWhispersPage();
  showToast('发送成功');
  setTimeout(() => simulateReply(), 2000);
}
function simulateReply() {
  const replies = ['收到你的悄悄话啦~','我也很想你！','今天过得怎么样？','爱你哟~','等下给你打电话','你是最棒的！'];
  const now = new Date();
  const r = { id: Date.now(), content: replies[Math.floor(Math.random()*replies.length)], isSelf: false, time: fmtTime(now), date: fmtDateShort(now) };
  const whispers = JSON.parse(localStorage.getItem('whispers')||'[]');
  whispers.unshift(r);
  localStorage.setItem('whispers', JSON.stringify(whispers));
  renderWhispersPage();
  showToast('收到回复！');
}
function clearAllWhispers() {
  showModal('确认清空', '确定要清空所有悄悄话吗？', '清空', '取消', () => {
    localStorage.removeItem('whispers');
    renderWhispersPage();
    showToast('已清空');
  });
}

// ============================================================
// Binding
// ============================================================
function renderBindingPage() {
  const binding = JSON.parse(localStorage.getItem('lovebell_binding')||'null');
  const box = document.getElementById('bindingStatusBox');
  const loverDiv = document.getElementById('currentLover');
  if (binding && binding.status === 'bound') {
    box.className = 'binding-status-box bound';
    box.textContent = '💕 已绑定恋人：' + binding.loverName;
    loverDiv.style.display = 'block';
  } else {
    box.className = 'binding-status-box unbound';
    box.textContent = '💔 尚未绑定恋人';
    loverDiv.style.display = 'none';
  }
  document.getElementById('bindingCodeDisplay').textContent = '';
  document.getElementById('bindingCodeDisplay').className = 'binding-code-placeholder';
  document.getElementById('bindingCopyBtn').style.display = 'none';
  document.getElementById('bindingInputCode').value = '';
  document.getElementById('bindingRemark').value = '';

  const restricted = localStorage.getItem('lovebell_binding_restricted') === 'true';
  const toggle = document.getElementById('strangerToggle');
  if (restricted) toggle.classList.add('on'); else toggle.classList.remove('on');
}

function generateBindingCode() {
  const binding = JSON.parse(localStorage.getItem('lovebell_binding')||'null');
  if (binding && binding.status === 'bound') { showToast('已绑定恋人，无法生成新绑定码'); return; }
  const code = randomCode(6);
  localStorage.setItem('lovebell_binding_code', JSON.stringify({
    code, userId: App.currentUser?App.currentUser.id:'unknown',
    userName: App.currentUser?App.currentUser.nickName:'未知',
    expiresAt: Date.now() + 86400000
  }));
  const el = document.getElementById('bindingCodeDisplay');
  el.textContent = code;
  el.className = 'binding-code-text';
  document.getElementById('bindingCopyBtn').style.display = 'inline-block';
  showToast('绑定码已生成，有效期24小时');
}

function copyBindingCode() {
  const text = document.getElementById('bindingCodeDisplay').textContent;
  if (!text || text === '点击下方按钮生成') return;
  if (navigator.clipboard) {
    navigator.clipboard.writeText(text).then(() => showToast('已复制')).catch(() => fallbackCopy(text));
  } else { fallbackCopy(text); }
}
function fallbackCopy(text) {
  const ta = document.createElement('textarea');
  ta.value = text; ta.style.cssText = 'position:fixed;opacity:0';
  document.body.appendChild(ta); ta.select();
  try { document.execCommand('copy'); showToast('已复制'); } catch(e) { showToast('复制失败'); }
  document.body.removeChild(ta);
}

function applyForBinding() {
  const binding = JSON.parse(localStorage.getItem('lovebell_binding')||'null');
  if (binding && binding.status === 'bound') { showToast('已绑定恋人'); return; }
  const inputCode = document.getElementById('bindingInputCode').value.trim().toUpperCase();
  const remark = document.getElementById('bindingRemark').value.trim();
  if (!inputCode) { showToast('请输入绑定码'); return; }
  const savedCode = JSON.parse(localStorage.getItem('lovebell_binding_code')||'null');
  if (!savedCode || savedCode.code !== inputCode) { showToast('绑定码不存在或已过期'); return; }
  if (savedCode.expiresAt < Date.now()) { showToast('绑定码已过期'); return; }
  if (savedCode.userId === (App.currentUser?App.currentUser.id:'')) { showToast('不能绑定自己哦'); return; }

  localStorage.setItem('lovebell_binding', JSON.stringify({
    status: 'bound', loverId: savedCode.userId, loverName: savedCode.userName,
    myName: App.currentUser?App.currentUser.nickName:'我', boundAt: Date.now(), remark
  }));
  localStorage.removeItem('lovebell_binding_code');
  document.getElementById('bindingInputCode').value = '';
  document.getElementById('bindingRemark').value = '';
  renderBindingPage();
  showToast('绑定成功！');
}

function removeBinding() {
  showModal('解除绑定', '确定要解除绑定吗？', '确定解除', '取消', () => {
    localStorage.removeItem('lovebell_binding');
    localStorage.setItem('lovebell_cooling_period', (Date.now()+86400000).toString());
    renderBindingPage();
    showToast('已解除绑定');
  });
}

function toggleStrangerRestriction() {
  const toggle = document.getElementById('strangerToggle');
  const isOn = !toggle.classList.contains('on');
  if (isOn) toggle.classList.add('on'); else toggle.classList.remove('on');
  localStorage.setItem('lovebell_binding_restricted', isOn.toString());
  showToast(isOn ? '已开启陌生人限制' : '已关闭陌生人限制');
}

function randomCode(len) {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let c = '';
  for (let i = 0; i < len; i++) c += chars[Math.floor(Math.random()*chars.length)];
  return c;
}

// ============================================================
// Love Test
// ============================================================
let testIdx = 0;
let testAnim = false;

function openLoveTest() {
  goToPanel(8);
}

function startTest() {
  App.resetTest();
  testIdx = 0; testAnim = false;
  document.getElementById('panelTestQ').classList.add('active');
  loadTestQuestion();
}

function closeTestQuestions() {
  document.getElementById('panelTestQ').classList.remove('active');
}

function loadTestQuestion() {
  const q = LOVE_TEST_QUESTIONS[testIdx];
  const prev = App.testAnswers.find(a => a.questionId === q.id);
  document.getElementById('testProgressFill').style.width = ((testIdx+1)/LOVE_TEST_QUESTIONS.length*100)+'%';
  document.getElementById('testProgressText').textContent = '第 '+(testIdx+1)+' 题 / 共 '+LOVE_TEST_QUESTIONS.length+' 题';
  document.getElementById('testDimTag').textContent = q.dimension==='D1'?'情感表达':q.dimension==='D2'?'冲突处理':'关系期待';
  document.getElementById('testQuestionTitle').textContent = q.title;
  const sel = prev ? prev.choice : null;
  document.getElementById('testOptions').innerHTML = q.options.map((o,i) =>
    '<div class="test-option-item'+(sel===i?' selected':'')+'" data-index="'+i+'" onclick="selectTestOption('+i+')"><span class="test-option-badge">'+o.label+'</span><span class="test-option-text">'+o.text+'</span>'+(sel===i?'<span class="test-option-check">✓</span>':'')+'</div>'
  ).join('');
  document.getElementById('testPrevBtn').disabled = testIdx === 0;
  const nb = document.getElementById('testNextBtn');
  nb.textContent = testIdx >= LOVE_TEST_QUESTIONS.length-1 ? '提交结果 →' : '下一题 →';
  nb.disabled = sel === null;
}

function selectTestOption(idx) {
  if (testAnim) return;
  const q = LOVE_TEST_QUESTIONS[testIdx];
  App.testAnswers = App.testAnswers.filter(a => a.questionId !== q.id);
  App.testAnswers.push({ questionId: q.id, choice: idx, score: q.options[idx].score });
  App.testAnswers.sort((a,b) => a.questionId - b.questionId);
  document.querySelectorAll('#testOptions .test-option-item').forEach(el => el.classList.remove('selected'));
  document.querySelectorAll('#testOptions .test-option-check').forEach(el => el.remove());
  const sel = document.querySelector('#testOptions .test-option-item[data-index="'+idx+'"]');
  if (sel) { sel.classList.add('selected'); const ck = document.createElement('span'); ck.className='test-option-check'; ck.textContent='✓'; sel.appendChild(ck); }
  document.getElementById('testNextBtn').disabled = false;
}

function testPrevQuestion() {
  if (testIdx <= 0 || testAnim) return;
  testAnim = true;
  setTimeout(() => { testIdx--; testAnim = false; loadTestQuestion(); }, 200);
}
function testNextQuestion() {
  if (testAnim) return;
  const sel = App.testAnswers.find(a => a.questionId === LOVE_TEST_QUESTIONS[testIdx].id);
  if (!sel) return;
  if (testIdx >= LOVE_TEST_QUESTIONS.length-1) { confirmSubmitTest(); return; }
  testAnim = true;
  setTimeout(() => { testIdx++; testAnim = false; loadTestQuestion(); }, 200);
}
function confirmSubmitTest() {
  showModal('确认提交', '你已完成 '+App.testAnswers.length+'/'+LOVE_TEST_QUESTIONS.length+' 题，确认提交吗？', '确认提交', '再改改', () => submitTestResult());
}
function submitTestResult() {
  try {
    if (!App.testAnswers.length) { showToast('请至少回答一道题'); return; }
    const result = calculateResult(App.testAnswers);
    if (!result || !result.personality) { showToast('计算失败，请重试'); return; }
    App.testPersonality = result.personality;
    App.testDimensions = result.dimensions;
    document.getElementById('panelTestQ').classList.remove('active');
    document.getElementById('panelTestResult').classList.add('active');
    renderTestResult();
  } catch(e) { console.error(e); showToast('出错了，请重试'); }
}
function renderTestResult() {
  const p = App.testPersonality;
  const dim = App.testDimensions;
  if (!p || !dim) return;
  document.getElementById('resultEmoji').textContent = p.emoji;
  document.getElementById('resultPersonalityName').textContent = p.name;
  document.getElementById('resultAnimalType').textContent = p.animal;
  document.getElementById('resultTags').innerHTML = p.keywords.map(k => '<span class="result-tag">#'+k+'</span>').join('');
  document.getElementById('resultProfile').textContent = p.profile;
  document.getElementById('resultInLove').textContent = p.inLove;
  document.getElementById('resultAdvice').textContent = p.advice;
  document.getElementById('resultBestMatch').textContent = p.bestMatch;
  ['d1','d2','d3'].forEach(k => {
    const bar = document.getElementById('bar-'+k); if(bar) bar.style.width = dim[k].score+'%';
    const sc = document.getElementById('score-'+k); if(sc) sc.textContent = dim[k].score;
  });
}
function retryTest() {
  showModal('重新测试', '清空结果，重新测试吗？', '确定', '取消', () => {
    App.resetTest();
    testIdx = 0;
    document.getElementById('panelTestResult').classList.remove('active');
    setTimeout(() => startTest(), 200);
  });
}
function closeTestResult() {
  document.getElementById('panelTestResult').classList.remove('active');
}

// ============================================================
// Init
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
  App.init();
  if (App.isLoggedIn()) {
    updateAllPanels();
    const binding = JSON.parse(localStorage.getItem('lovebell_binding')||'null');
    if (binding && binding.status === 'bound') {
      scrollToPanel(4); // Home
      updateDots(4);
    } else {
      scrollToPanel(3); // Binding
      updateDots(3);
    }
  } else {
    updateAllPanels();
    scrollToPanel(1); // Register first
    updateDots(1);
  }
});
