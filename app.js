async function loadStore() {
  const response = await fetch('./categories/tebex-categories.json');

  if (!response.ok) {
    throw new Error(`Could not load store data (${response.status})`);
  }

  return response.json();
}

function slugToId(slug) {
  return `category-${slug}`;
}

function renderStore(data) {
  const storeName = document.getElementById('storeName');
  const categoryNav = document.getElementById('categoryNav');
  const packagesRoot = document.getElementById('packagesRoot');
  const template = document.getElementById('packageCardTemplate');

  storeName.textContent = data.store_name;

  for (const category of data.categories) {
    const categoryId = slugToId(category.slug);

    const link = document.createElement('a');
    link.className = 'category-link';
    link.href = `#${categoryId}`;
    link.textContent = `${category.name} (${category.packages.length})`;
    categoryNav.appendChild(link);

    const section = document.createElement('section');
    section.className = 'category-section';
    section.id = categoryId;

    const title = document.createElement('h2');
    title.textContent = category.name;
    section.appendChild(title);

    const grid = document.createElement('div');
    grid.className = 'card-grid';

    for (const pkg of category.packages) {
      const fragment = template.content.cloneNode(true);
      fragment.querySelector('.card__title').textContent = pkg.name;
      fragment.querySelector('.card__price').textContent = `${pkg.price.toFixed(2)} ${data.currency}`;
      fragment.querySelector('.card__description').textContent = pkg.description;

      const cta = fragment.querySelector('.card__cta');
      cta.dataset.packageName = pkg.name;
      cta.addEventListener('click', () => {
        alert(`Poveži checkout za paket: ${pkg.name}`);
      });

      grid.appendChild(fragment);
    }

    section.appendChild(grid);
    packagesRoot.appendChild(section);
  }
}

(async function init() {
  try {
    const storeData = await loadStore();
    renderStore(storeData);
  } catch (error) {
    document.getElementById('storeName').textContent = 'Napaka pri nalaganju trgovine';
    console.error(error);
  }
})();
