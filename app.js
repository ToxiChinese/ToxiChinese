const editor = document.getElementById('editor');
const previewPane = document.getElementById('previewPane');
const saveDraftBtn = document.getElementById('saveDraft');
const newDocBtn = document.getElementById('newDoc');
const exportBtn = document.getElementById('exportBtn');

const fields = ['topic', 'goals', 'vocab', 'patterns'];

function buildPreview() {
  const topic = document.getElementById('topic').value.trim();
  const goals = document.getElementById('goals').value.trim();
  const vocab = document.getElementById('vocab').value.trim();
  const patterns = document.getElementById('patterns').value.trim();
  const lesson = editor.innerText.trim();

  previewPane.textContent = [
    `Chủ đề: ${topic || '(chưa nhập)'}`,
    '',
    'Mục tiêu học tập:',
    goals || '(chưa nhập)',
    '',
    'Từ vựng trọng tâm:',
    vocab || '(chưa nhập)',
    '',
    'Mẫu câu:',
    patterns || '(chưa nhập)',
    '',
    'Nội dung bài học:',
    lesson || '(chưa nhập)'
  ].join('\n');
}

function saveDraft() {
  const payload = {
    topic: document.getElementById('topic').value,
    goals: document.getElementById('goals').value,
    vocab: document.getElementById('vocab').value,
    patterns: document.getElementById('patterns').value,
    lessonHtml: editor.innerHTML
  };
  localStorage.setItem('chinese-curriculum-draft', JSON.stringify(payload));
  alert('Đã lưu bản nháp vào trình duyệt.');
}

function loadDraft() {
  const raw = localStorage.getItem('chinese-curriculum-draft');
  if (!raw) return;
  const draft = JSON.parse(raw);
  document.getElementById('topic').value = draft.topic || '';
  document.getElementById('goals').value = draft.goals || '';
  document.getElementById('vocab').value = draft.vocab || '';
  document.getElementById('patterns').value = draft.patterns || '';
  editor.innerHTML = draft.lessonHtml || '';
}

function clearDocument() {
  fields.forEach((id) => {
    document.getElementById(id).value = '';
  });
  editor.innerHTML = '<h3>Bài mới</h3><p>Soạn nội dung tại đây...</p>';
  buildPreview();
}

function exportText() {
  buildPreview();
  const blob = new Blob([previewPane.textContent], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'giao-trinh-tieng-trung.txt';
  a.click();
  URL.revokeObjectURL(url);
}

document.querySelectorAll('[data-cmd]').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.execCommand(btn.dataset.cmd, false, null);
    editor.focus();
    buildPreview();
  });
});

[editor, ...fields.map((id) => document.getElementById(id))].forEach((el) => {
  el.addEventListener('input', buildPreview);
});

saveDraftBtn.addEventListener('click', saveDraft);
newDocBtn.addEventListener('click', clearDocument);
exportBtn.addEventListener('click', exportText);

loadDraft();
buildPreview();
