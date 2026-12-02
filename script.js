const filters = document.querySelectorAll('.filter');
const recipes = document.querySelectorAll('.recipe');
const emptyMessage = document.getElementById('emptyMessage');

filters.forEach(button => button.addEventListener('click', () => {
  filters.forEach(item => item.classList.remove('active'));
  button.classList.add('active');
  const category = button.dataset.filter;
  let visible = 0;
  recipes.forEach(recipe => {
    const show = category === 'all' || recipe.dataset.category === category;
    recipe.hidden = !show;
    if (show) visible++;
  });
  emptyMessage.hidden = visible !== 0;
}));

const modal = document.getElementById('modal');
const modalTitle = document.getElementById('modalTitle');
const modalText = document.getElementById('modalText');
function closeModal(){ modal.classList.remove('open'); modal.setAttribute('aria-hidden','true'); }
document.querySelectorAll('.details').forEach(button => button.addEventListener('click', () => {
  const [title, text] = button.dataset.recipe.split('|');
  modalTitle.textContent = title;
  modalText.textContent = text;
  modal.classList.add('open');
  modal.setAttribute('aria-hidden','false');
}));
document.getElementById('closeModal').addEventListener('click', closeModal);
document.getElementById('doneModal').addEventListener('click', closeModal);
modal.addEventListener('click', event => { if(event.target === modal) closeModal(); });
document.addEventListener('keydown', event => { if(event.key === 'Escape') closeModal(); });

const tips = [
  'Перед нарезкой дай ножу быть острым — так готовить быстрее и безопаснее.',
  'Добавляй соль постепенно и пробуй блюдо в процессе приготовления.',
  'Дай мясу или рыбе немного отдохнуть после приготовления — так соки распределятся равномернее.',
  'Подготовь ингредиенты заранее: так у плиты будет гораздо спокойнее.',
  'Свежая зелень в конце приготовления добавляет блюду яркий аромат.'
];
let tipIndex = 0;
document.getElementById('newTip').addEventListener('click', () => {
  tipIndex = (tipIndex + 1) % tips.length;
  document.getElementById('tipText').textContent = tips[tipIndex];
});

document.getElementById('menuToggle').addEventListener('click', () => {
  document.getElementById('nav').classList.toggle('open');
});
document.querySelectorAll('#nav a').forEach(link => link.addEventListener('click', () => {
  document.getElementById('nav').classList.remove('open');
}));
