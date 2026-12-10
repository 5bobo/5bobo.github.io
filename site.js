const viewer = document.querySelector('dialog');
const enlarged = viewer.querySelector('img');
const description = viewer.querySelector('p');
let opener;

for (const figure of document.querySelectorAll('[data-zoom-image]')) {
  const caption = figure.querySelector('figcaption').textContent;
  const link = figure.querySelector('a');
  const picture = link.querySelector('img');

  link.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    opener = link;
    enlarged.src = picture.closest('picture') ? picture.currentSrc : link.href;
    enlarged.alt = picture.alt;
    description.textContent = caption;
    viewer.showModal();
  });
}

viewer.addEventListener('close', () => opener?.focus());

for (const gallery of document.querySelectorAll('[data-scene-gallery]')) {
  const scenes = [...gallery.querySelectorAll('[data-scene-label]')];
  if (scenes.length < 2) continue;

  const controls = document.createElement('div');
  controls.className = 'scene-controls';
  controls.setAttribute('role', 'group');
  controls.setAttribute('aria-label', gallery.dataset.sceneGallery);
  const buttons = scenes.map(scene => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = scene.dataset.sceneLabel;
    controls.append(button);
    return button;
  });

  function selectScene(index) {
    scenes.forEach((scene, position) => {
      const active = position === index;
      if (!active) scene.querySelector('video')?.pause();
      scene.hidden = !active;
      buttons[position].setAttribute('aria-pressed', String(active));
    });
  }

  buttons.forEach((button, index) => {
    button.addEventListener('click', () => selectScene(index));
  });
  gallery.prepend(controls);
  selectScene(0);
}
