export function clearGrid(grid) {
grid.innerHTML = '';
}

export function renderPhotos(grid, template, photos) {
const frag = document.createDocumentFragment();

for (const p of photos) {
const node = template.content.cloneNode(true);

const a = node.querySelector('.thumb');
const img = node.querySelector('img');
const userA = node.querySelector('.user');
const avatar = node.querySelector('.avatar');
const name = node.querySelector('.name');
const count = node.querySelector('.count');

a.href = `${p.links.html}?utm_source=pinsplash&utm_medium=referral`;
img.src = p.urls.small; // small: buen equilibrio calidad/peso
img.alt = p.alt_description || p.description || 'Foto de Unsplash';
img.width = p.width;
img.height = p.height;

userA.href = `${p.user.links.html}?utm_source=pinsplash&utm_medium=referral`;
avatar.src = p.user.profile_image.small;
avatar.alt = `Avatar de ${p.user.name}`;
name.textContent = p.user.name;

count.textContent = String(p.likes ?? 0);

frag.appendChild(node);
}

grid.appendChild(frag);
}