type PlanItem = {
  id: string;
  title: string;
  category: string;
  note: string;
  addedAt: string;
};

const STORAGE_KEY = 'ome-railway-park-plan-v1';
const buttons = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-plan-button]'));
const listRoot = document.querySelector<HTMLElement>('#plan-list');
const emptyState = document.querySelector<HTMLElement>('#plan-empty');
const countNodes = Array.from(document.querySelectorAll<HTMLElement>('[data-plan-count]'));
const clearButton = document.querySelector<HTMLButtonElement>('#plan-clear');
const exportButton = document.querySelector<HTMLButtonElement>('#plan-export');
const toast = document.querySelector<HTMLElement>('#plan-toast');
let toastTimer = 0;

const readPlan = (): PlanItem[] => {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

const writePlan = (items: PlanItem[]) => {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
};

const escapeText = (value: string) =>
  value.replace(/[&<>'"]/g, (char) =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#039;', '"': '&quot;' }[char] ?? char),
  );

const showToast = (message: string) => {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('is-visible');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove('is-visible'), 1900);
};

const updateButtons = (items: PlanItem[]) => {
  const savedIds = new Set(items.map((item) => item.id));
  buttons.forEach((button) => {
    const id = button.dataset.planId ?? '';
    const label = button.querySelector<HTMLElement>('[data-plan-label]');
    const isSaved = savedIds.has(id);
    button.setAttribute('aria-pressed', String(isSaved));
    button.dataset.saved = String(isSaved);
    button.classList.toggle('ring-4', isSaved);
    button.classList.toggle('ring-[#e6541a]/20', isSaved);
    button.classList.toggle('border-[#e6541a]/50', isSaved);
    if (label) label.textContent = isSaved ? 'リストから外す' : button.dataset.defaultLabel ?? '行程リストに追加';
  });
};

const updateCounts = (items: PlanItem[]) => {
  countNodes.forEach((node) => {
    node.textContent = String(items.length);
  });
};

const renderList = (items: PlanItem[]) => {
  if (!listRoot) return;
  listRoot.innerHTML = '';
  if (emptyState) emptyState.hidden = items.length > 0;

  items.forEach((item, index) => {
    const card = document.createElement('article');
    card.className = 'paper-card p-5';
    card.innerHTML = `
      <div class="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p class="text-xs font-black tracking-[0.16em] text-[#8b310e]">${String(index + 1).padStart(2, '0')} / ${escapeText(item.category)}</p>
          <h3 class="mt-2 text-xl font-black text-[#191816]">${escapeText(item.title)}</h3>
          ${item.note ? `<p class="mt-2 text-sm leading-7 text-[#6f665e]">${escapeText(item.note)}</p>` : ''}
        </div>
        <button type="button" class="focus-ring rounded-full border border-black/10 bg-white px-3 py-2 text-sm font-black text-[#191816]" data-plan-remove="${escapeText(item.id)}">削除</button>
      </div>
    `;
    listRoot.appendChild(card);
  });
};

const refresh = () => {
  const items = readPlan();
  updateButtons(items);
  updateCounts(items);
  renderList(items);
};

buttons.forEach((button) => {
  button.dataset.defaultLabel = button.querySelector<HTMLElement>('[data-plan-label]')?.textContent ?? '行程リストに追加';
  button.addEventListener('click', () => {
    const id = button.dataset.planId;
    const title = button.dataset.planTitle;
    if (!id || !title) return;

    const items = readPlan();
    const existing = items.find((item) => item.id === id);
    const next = existing
      ? items.filter((item) => item.id !== id)
      : [
          ...items,
          {
            id,
            title,
            category: button.dataset.planCategory ?? '青梅鉄道公園',
            note: button.dataset.planNote ?? '',
            addedAt: new Date().toISOString(),
          },
        ];

    writePlan(next);
    refresh();
    showToast(existing ? '行程リストから外しました' : '行程リストに保存しました');
  });
});

listRoot?.addEventListener('click', (event) => {
  const target = event.target as HTMLElement | null;
  const removeButton = target?.closest<HTMLButtonElement>('[data-plan-remove]');
  if (!removeButton) return;
  const id = removeButton.dataset.planRemove;
  if (!id) return;
  const next = readPlan().filter((item) => item.id !== id);
  writePlan(next);
  refresh();
  showToast('削除しました');
});

clearButton?.addEventListener('click', () => {
  writePlan([]);
  refresh();
  showToast('行程リストを空にしました');
});

exportButton?.addEventListener('click', () => {
  const items = readPlan();
  const text = items.length
    ? items.map((item, index) => `${index + 1}. ${item.title}（${item.category}）${item.note ? ` - ${item.note}` : ''}`).join('\n')
    : '行程リストは空です。';
  const blob = new Blob([`青梅鉄道公園 行程リスト\n\n${text}\n`], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'ome-railway-park-plan.txt';
  link.click();
  URL.revokeObjectURL(url);
});

refresh();
