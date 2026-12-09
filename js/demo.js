// Editable descriptions for the classroom zones.
const zones = {
  projection: {
    title: 'Projection wall',
    copy: 'Use the front wall for material the whole class needs to see. The side panel keeps the lesson agenda visible.',
    materials: 'Projector, matt screen, interactive side panel, shelf and charging dock for three reusable digital pens, and a digital clock visible from the seats.',
    example: 'Project an image and underline prepositions on the interactive panel. Clear the digital notes to reuse the activity with the next group.'
  },
  magnetic: {
    title: 'Magnetic wall',
    copy: 'Move cards, write with a dry-wipe pen and change the activity on writable steel panels.',
    materials: 'Finished steel panels, laminated cards, magnetic sheet holders and enclosed magnets.',
    example: 'Each group arranges word cards to make a sentence, then changes one card to turn it into a question.'
  },
  stations: {
    title: 'Chairs with writing tablets',
    copy: 'Group the chairs for collaborative work or turn them towards the front for instruction.',
    materials: 'Chairs with writing tablets, under-seat trays and castors, plus team role cards.',
    example: 'Make three groups of five. Give each group a set of cards and ask students to rotate roles.'
  },
  gallery: {
    title: 'Display gallery',
    copy: 'A changing display at eye level lets the class browse examples and share its work.',
    materials: 'Display rail, reusable sheet holders and a cork strip for pinning materials.',
    example: 'Display each group’s posters and leave a question card to guide the gallery walk.'
  },
  storage: {
    title: 'Teacher station',
    copy: 'Frequently used resources are organised by activity and ready to hand out when the layout changes.',
    materials: 'Front desk and teacher’s chair, cupboard with a labelled drawer, trolley and bag storage units.',
    example: 'Prepare a set of cards for each group and a tray to collect resources at the end.'
  }
};

const modes = {
  lesson: { zone: 'projection', note: 'Face the chairs towards the front and use the projected material alongside cards on the magnetic wall.' },
  teams: { zone: 'stations', note: 'Create three groups of five and leave aisles between the chairs and the magnetic wall.' },
  show: { zone: 'gallery', note: 'Move chairs to both sides and keep the centre clear for a gallery walk.' }
};

const zoneButtons = document.querySelectorAll('.zone');
const modeButtons = document.querySelectorAll('.mode');

function selectZone(id) {
  const zone = zones[id];
  document.querySelector('#zone-title').textContent = zone.title;
  document.querySelector('#zone-copy').textContent = zone.copy;
  document.querySelector('#zone-materials').textContent = zone.materials;
  document.querySelector('#zone-example').textContent = zone.example;
  zoneButtons.forEach(button => button.setAttribute('aria-pressed', button.dataset.zone === id));
}

function selectMode(id) {
  const mode = modes[id];
  document.querySelector('#desks').dataset.layout = id;
  modeButtons.forEach(button => button.setAttribute('aria-pressed', button.dataset.mode === id));
  zoneButtons.forEach(button => button.classList.toggle('is-focus', button.dataset.zone === mode.zone));
  document.querySelector('#mode-note').textContent = mode.note;
  selectZone(mode.zone);
}

zoneButtons.forEach(button => button.addEventListener('click', () => selectZone(button.dataset.zone)));
modeButtons.forEach(button => button.addEventListener('click', () => {
  selectMode(button.dataset.mode);
  if (button.dataset.mode==='teams') document.dispatchEvent(new CustomEvent('classroom-challenge',{detail:'demo'}));
}));
selectMode('lesson');

// Magnetic wall demonstration.
const board = document.querySelector('#board');
const boardEmpty = document.querySelector('#board-empty');
const boardStatus = document.querySelector('#board-status');
const magnets = document.querySelectorAll('.magnet');

magnets.forEach((button, index) => {
  button.addEventListener('click', () => {
    const pinId = 'pin-' + index;
    const existing = document.getElementById(pinId);
    if (existing) {
      existing.remove();
    } else {
      const pin = document.createElement('span');
      pin.id = pinId;
      pin.className = button.className;
      pin.textContent = button.textContent;
      board.append(pin);
      document.dispatchEvent(new CustomEvent('classroom-challenge',{detail:'magnet-demo'}));
    }
    button.setAttribute('aria-pressed', String(!existing));
    boardEmpty.hidden = Boolean(board.querySelector('.magnet'));
    boardStatus.textContent = button.textContent + (existing ? ' removed from the board.' : ' added to the board.');
  });
});

// Preview a local media file.
const input = document.querySelector('#media-file');
const preview = document.querySelector('#preview');
const status = document.querySelector('#media-status');
let previewUrl = '';

input.addEventListener('change', () => {
  preview.replaceChildren();
  if (previewUrl) URL.revokeObjectURL(previewUrl);
  previewUrl = '';
  status.textContent = '';
  const file = input.files[0];
  if (!file) return;
  const type = file.type.split('/')[0];
  const tags = { image: 'img', video: 'video', audio: 'audio' };
  if (!Object.hasOwn(tags, type)) {
    status.textContent = 'Choose an image, video or audio file.';
    return;
  }
  const media = document.createElement(tags[type]);
  if (type === 'image') media.alt = 'Preview of ' + file.name;
  else media.controls = true;
  media.addEventListener('error', () => {
    status.textContent = 'Your browser could not open this format. Try JPG, PNG, MP4 or MP3.';
  });
  previewUrl = URL.createObjectURL(file);
  media.src = previewUrl;
  status.textContent = file.name;
  preview.append(media);
});
