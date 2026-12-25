const steps = [
  {
    short: 'Stil', name: 'Stil & Atmosphäre', heading: 'Wie soll sich Ihre Küche anfühlen?',
    intro: 'In 5 Schritten zur Empfehlung mit Preisrahmen.',
    options: [
      { key: 'holz', name: 'Natur & Holz', detail: 'Natürliche Materialien mit wohnlichem Charakter', image: 'holz' },
      { key: 'dunkel', name: 'Dunkel & präzise', detail: 'Elegant, markant und modern', image: 'dunkel' },
      { key: 'hell', name: 'Hell & reduziert', detail: 'Klar, ruhig und zeitlos', image: 'hell' },
      { key: 'rahmen', name: 'Zeitlos & handwerklich', detail: 'Zurückhaltend, hochwertig und beständig', image: 'rahmen' }
    ]
  },
  {
    short: 'Raumform', name: 'Raumform & Größe', heading: 'Wie ist Ihr Raum geschnitten?',
    intro: 'Wählen Sie Ihre Küchenform.',
    options: [
      { key: 'line', name: 'Einzeilig', detail: 'Kompakt an einer Wand', icon: 'M9 14h54v12H9zM27 14v12m18-12v12', islandIcon: 'M22 35h28v12H22z' },
      { key: 'two-line', name: 'Zweizeilig', detail: 'Zwei gegenüberliegende Küchenzeilen', icon: 'M9 10h54v10H9zM9 40h54v10H9zM27 10v10m18-10v10M27 40v10m18-10v10', islandIcon: 'M24 25h24v10H24z' },
      { key: 'l', name: 'L-Form', detail: 'Zwei verbundene Arbeitsseiten', icon: 'M9 11h13v23h41v12H9zM9 23h13m14 11v12m14-12v12', islandIcon: 'M33 14h24v12H33z' },
      { key: 'u', name: 'U-Form', detail: 'Drei Seiten mit viel Arbeitsfläche', icon: 'M9 9h11v31h32V9h11v42H9zM9 24h11m32 0h11m-27 16v11', islandIcon: 'M29 14h14v18H29z' }
    ]
  },
  {
    short: 'Material', name: 'Arbeitsplatte & Material', heading: 'Welche Arbeitsplatte gefällt Ihnen am besten?',
    intro: 'Wählen Sie Ihren Materialfavoriten.',
    options: [
      { key: 'keramik', name: 'Keramik (Dekton)', detail: 'Hitzebeständig und pflegeleicht', image: 'keramik' },
      { key: 'multiplex', name: 'Multiplex', detail: 'Design-Oberfläche, Kante wahlweise sichtbar oder verdeckt', image: 'multiplex' },
      { key: 'stein', name: 'Naturstein', detail: 'Individuelle Zeichnung und Haptik', image: 'stein' },
      { key: 'eiche', name: 'Massivholz', detail: 'Warme Oberfläche, die mit der Zeit Patina entwickelt', image: 'eiche' },
      { key: 'edelstahl', name: 'Edelstahl', detail: 'Gebürstete Oberfläche mit feiner Metallstruktur', image: 'edelstahl' }
    ]
  },
  {
    short: 'Ausstattung', name: 'Ausstattung', heading: 'Worauf möchten Sie nicht verzichten?',
    intro: 'Wählen Sie Ihre gewünschten Extras.',
    multiple: true,
    options: [
      { key: 'speisekammertuer', name: 'Durchgang zur Back Kitchen', detail: 'In die Küchenfront integrierter Zugang, individuell kalkuliert', icon: 'M13 48h46M22 48V12h28v36M22 12l20 5v31m-6-17h2' },
      { key: 'muldenluefter', name: 'Muldenlüfter', detail: 'Kochfeld mit integriertem Abzug', icon: 'M11 14h50v32H11zM36 20v20m-4-15h8m-8 5h8m-8 5h8 M23 24a6 6 0 1 0 0 12a6 6 0 1 0 0-12 M49 24a6 6 0 1 0 0 12a6 6 0 1 0 0-12' },
      { key: 'deckenhohe-schraenke', name: 'Deckenhohe Küchenschränke', detail: 'Schränke bis zur Decke für zusätzlichen Stauraum', icon: 'M12 10h48v40H12zM28 10v40m16-40v40m-32-28h48' },
      { key: 'licht', name: 'Integriertes Licht', detail: 'Licht für Arbeitsflächen, Nischen und Regale', icon: 'M14 18h44v7H14zM25 30l-5 9m16-9v12m11-12 5 9' },
      { key: 'grifflos', name: 'Grifflos', detail: 'Glatte Fronten mit Öffnung per Fingerdruck', icon: 'M12 12h48v36H12zM36 12v36M12 30h48' },
      { key: 'griffvarianten', name: 'Griffvarianten', detail: 'Griffe, Griffmulden und Griffleisten', icon: 'M13 14h46v34H13zM13 25h46v5H13m13-5q10 11 20 0' },
      {
        key: 'monoblock', name: 'Kücheninsel als Monoblock',
        detail: 'Arbeitsplatte und Seiten aus demselben Material. So wirkt die Insel wie aus einem Stück.',
        icon: 'M9 22l13-10h41v25L50 47H9zM9 22h41l13-10M50 22v25'
      },
      {
        key: 'besondere-kuechengeraete', name: 'Besondere Küchengeräte',
        detail: 'Zum Beispiel Weinkühlschrank, Dampfgarer oder Wärmeschublade.',
        resultLabel: 'Besondere Küchengeräte gewünscht',
        icon: 'M16 9h40v42H16zM16 19h40m-40 23h40M23 25h26v11H23zm8 21h10'
      }
    ]
  },
  {
    short: 'Kontakt', name: 'Zeitplan & Kontakt', heading: 'Wann möchten Sie starten?',
    intro: 'Ergänzen Sie Ihre Angaben für eine persönliche Empfehlung.',
    options: [
      { key: 'soon', name: 'In 3–6 Monaten' }, { key: 'later', name: 'In 6–12 Monaten' },
      { key: 'future', name: 'Später als in einem Jahr' }, { key: 'open', name: 'Termin noch offen' }
    ]
  }
];

const stage = document.querySelector('#stage');
const workspace = document.querySelector('.workspace');
const progress = document.querySelector('#progress');
const form = document.querySelector('#planner');
const back = document.querySelector('#back');
const next = document.querySelector('#next');
const specs = document.querySelector('#specs');
const caption = document.querySelector('#image-caption');
const scene = document.querySelector('#scene');
const scenePhoto = document.querySelector('#scene-photo');
const sceneDetail = document.querySelector('#scene-detail');
const sceneImage = document.querySelector('.scene-image');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const selected = ['holz', null, null, [], null];
const equipmentOrder = new Set();
const equipmentPhotos = {
  monoblock: {
    file: 'detail-monoblock.webp', title: 'Kücheninsel als Monoblock',
    alt: 'Helle Kücheninsel mit marmorierter Arbeitsplatte und passenden Seitenflächen',
    caption: 'Die Marmoroptik setzt sich von der Arbeitsplatte an den Seiten fort.'
  },
  speisekammertuer: {
    file: 'detail-durchgangstuer.webp', title: 'Durchgang zur Back Kitchen',
    alt: 'Offener Durchgang in einer weißen Hochschrankfront',
    caption: 'Flächenbündig in die Küchenfront integriert.'
  },
  'deckenhohe-schraenke': {
    file: 'detail-einbauschraenke.webp', title: 'Deckenhohe Küchenschränke',
    alt: 'Deckenhohe Einbauschränke mit Holznische und integriertem Backofen',
    caption: 'Stauraum bis zur Decke mit integrierter Nische.'
  },
  muldenluefter: {
    file: 'detail-muldenluefter.webp', title: 'Muldenlüfter',
    alt: 'Kochdampf zieht zum runden Abzug in der Mitte des Kochfelds',
    caption: 'Kochfeld mit integriertem Abzug, hier von BORA.'
  },
  licht: {
    file: 'detail-licht.webp', title: 'Integriertes Licht',
    alt: 'Eine Lichtleiste beleuchtet ein offenes Regal in einer dunklen Schrankwand',
    caption: 'Eine integrierte Lichtleiste beleuchtet das Regal.'
  },
  grifflos: {
    file: 'detail-grifflos.webp', title: 'Grifflos',
    alt: 'Dunkle Kochinsel mit glatten Fronten ohne aufgesetzte Griffe',
    caption: 'Glatte Fronten an der Kochinsel.'
  },
  griffvarianten: {
    file: 'detail-griffvarianten.webp', title: 'Griffleisten',
    alt: 'Zwei Griffleisten unter einer dunklen Arbeitsplatte',
    caption: 'Schmale Griffleisten direkt unter der Arbeitsplatte.'
  },
  'besondere-kuechengeraete': {
    file: 'detail-besondere-kuechengeraete.webp', title: 'Besondere Küchengeräte',
    alt: 'Schwarze Einbaugeräte in einer Schrankwand mit Holzfronten',
    caption: 'Mehrere Einbaugeräte bündig in die Schrankwand integriert.'
  }
};
const projectTypes = ['Neubau', 'Küchentausch', 'Umbau', 'Noch offen'];
const roomFeatures = ['Dachschrägen', 'Sichtbalken oder Stützen', 'Nischen oder Vorsprünge'];
const customFeatures = ['Garderobe', 'Ankleide', 'Sitzfenster', 'Badmöbel', 'Möbel für den Hauswirtschaftsraum'];
const frontOptions = [
  { key: 'dekor', name: 'Dekorfronten', detail: 'Melaminbeschichtet, in Uni oder Holzdekor.' },
  { key: 'matt', name: 'Matte Fronten', detail: 'EGGER PerfectSense mit Anti-Fingerprint-Oberfläche.' },
  { key: 'exklusiv', name: 'Exklusive Fronten', detail: 'Zum Beispiel Massivholz, Keramik oder Glas.' }
];
const planningNotes = { 'project-type': [], 'room-features': [], 'kitchen-island': [], 'custom-features': [], 'front-finish': [] };
const contact = {};
let stepIndex = 0;
let farthest = 0;
let completed = false;
let premiumDevices = false;
let imageRequest = 0;
let displayedPreview = 'style:holz';
let outgoingScene;
let stageAnimation;

const asset = (image, small = false) => `assets/${image}${small ? '-karte' : ''}.webp`;
const currentOption = (index) => steps[index].options.find(({key}) => key === selected[index]);
const hasIsland = () => planningNotes['kitchen-island'].length > 0;
const roomLabel = (room) => room.name + (hasIsland() ? ' mit Kochinsel' : '');
const heading = (label, title, description) =>
  `<p class="kicker">${label}</p><h1 tabindex="-1">${title}</h1><p class="intro">${description}</p>`;

function optionalChoices(name, title, choices, { multiple = false, description = '' } = {}) {
  return `<fieldset class="project-type">
    <legend>${title} <span>Optional</span></legend>
    ${description ? `<p class="option-note">${description}</p>` : ''}
    <div class="project-type-options">${choices.map((choice) => `<label>
      <input type="${multiple ? 'checkbox' : 'radio'}" name="${name}" value="${choice}" ${planningNotes[name].includes(choice) ? 'checked' : ''}>
      <span>${choice}</span>
    </label>`).join('')}</div>
  </fieldset>`;
}

const planningFields = [
  null,
  () => optionalChoices('kitchen-island', 'Kochinsel', ['Mit Kochinsel'], { multiple: true }) +
    optionalChoices('room-features', 'Gibt es besondere Raumgegebenheiten?', roomFeatures, { multiple: true }),
  () => `<fieldset class="project-type front-options">
    <legend>Welche Fronten wünschen Sie sich? <span>Optional</span></legend>
    <div class="front-choices">${frontOptions.map(({key, name, detail}) => `<label class="choice">
      <input type="radio" name="front-finish" value="${key}" ${planningNotes['front-finish'].includes(key) ? 'checked' : ''}>
      <span class="tile"><span class="tile-copy"><strong>${name}</strong><small>${detail}</small><span class="indicator" aria-hidden="true"></span></span></span>
    </label>`).join('')}</div>
    <button class="front-clear" type="button" ${planningNotes['front-finish'].length ? '' : 'hidden'}>Frontauswahl zurücksetzen</button>
  </fieldset>`,
  () => optionalChoices('custom-features', 'Weitere Wünsche nach Maß', customFeatures, {
    multiple: true,
    description: 'Diese Wünsche kalkulieren wir individuell.'
  }),
  () => optionalChoices('project-type', 'Was planen Sie?', projectTypes)
];

function replaceScene(key, update) {
  if (key === displayedPreview) return;
  outgoingScene?.remove();
  outgoingScene = undefined;
  const previous = scenePhoto.hidden ? sceneDetail : scenePhoto;
  if (!reducedMotion.matches && scene.offsetWidth && typeof previous.animate === 'function') {
    const overlay = previous.cloneNode(true);
    overlay.removeAttribute('id');
    overlay.querySelectorAll('[id]').forEach((element) => element.removeAttribute('id'));
    overlay.setAttribute('aria-hidden', 'true');
    overlay.inert = true;
    overlay.classList.add('scene-outgoing');
    scene.append(overlay);
    outgoingScene = overlay;
    overlay.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 320, easing: 'ease-in-out' })
      .addEventListener('finish', () => {
        overlay.remove();
        if (outgoingScene === overlay) outgoingScene = undefined;
      }, { once: true });
  }
  update();
  displayedPreview = key;
}

function renderSceneDetail(key, content) {
  replaceScene(key, () => {
    scenePhoto.hidden = true;
    sceneDetail.hidden = false;
    sceneDetail.innerHTML = content;
  });
}

async function preparePhoto(src) {
  const image = new Image();
  image.src = src;
  try {
    await image.decode();
    return src;
  } catch {
    return null;
  }
}

async function showScene() {
  const requested = ++imageRequest;
  if (stepIndex === 4) return;

  if (stepIndex === 1) {
    const room = currentOption(1);
    renderSceneDetail(`room:${room?.key ?? ''}:${hasIsland()}`, room
      ? `<svg class="scene-plan" viewBox="0 0 72 60" aria-hidden="true"><path d="${room.icon}"/>${hasIsland() ? `<path class="scene-plan-island" d="${room.islandIcon}"/>` : ''}</svg>
        <p class="scene-detail-title">${roomLabel(room)}</p><p class="scene-detail-label">Schematischer Grundriss</p>`
      : '<p class="scene-detail-title">Küchenform</p><p class="scene-detail-label">Wählen Sie eine Küchenform für die Grundrissansicht.</p>');
    return;
  }

  if (stepIndex === 2) {
    const material = currentOption(2);
    if (!material) {
      renderSceneDetail('material:', '<p class="scene-detail-title">Arbeitsplatte</p><p class="scene-detail-label">Wählen Sie eine Oberfläche für die Detailansicht.</p>');
      return;
    }
    const key = `material:${material.key}`;
    if (displayedPreview === key) return;
    const src = await preparePhoto(asset(`material-${material.key}`)) ?? await preparePhoto(asset(material.image, true));
    if (requested !== imageRequest) return;
    renderSceneDetail(src ? key : `${key}:missing`, src
      ? `<figure class="scene-example" data-material="${material.key}">
        <div class="scene-example-media"><img src="${src}" alt=""></div>
        <figcaption><strong>${material.name}</strong><span>Materialbeispiel</span></figcaption>
      </figure>`
      : `<p class="scene-detail-title">${material.name}</p><p class="scene-detail-label">Materialbild derzeit nicht verfügbar.</p>`);
    return;
  }

  if (stepIndex === 3) {
    const option = [...equipmentOrder].reverse().find((key) => Object.hasOwn(equipmentPhotos, key));
    if (!option) {
      const description = selected[3].length
        ? 'Für Ihre Auswahl ist kein Detailfoto hinterlegt.'
        : 'Wählen Sie Ihre gewünschte Ausstattung für die Vorschau.';
      renderSceneDetail(selected[3].length ? 'equipment:no-photo' : 'equipment:',
        `<p class="scene-detail-title">Ausstattung</p><p class="scene-detail-label">${description}</p>`);
      return;
    }

    const key = `equipment:${option}`;
    if (displayedPreview === key) return;
    const { file, title, alt, caption: detail } = equipmentPhotos[option];
    const src = await preparePhoto(`assets/${file}`);
    if (requested !== imageRequest) return;
    renderSceneDetail(src ? key : `${key}:missing`, src
      ? `<figure class="scene-example" data-equipment="${option}">
        <div class="scene-example-media"><img src="${src}" alt="${alt}"></div>
        <figcaption><strong>${title}</strong><span>${detail}</span></figcaption>
      </figure>`
      : `<p class="scene-detail-title">${title}</p><p class="scene-detail-label">Ausstattungsbild derzeit nicht verfügbar.</p>`);
    return;
  }

  const style = currentOption(0);
  const key = `style:${style.key}`;
  if (displayedPreview === key) return;
  const src = asset(style.image);
  const ready = sceneImage.getAttribute('src') === src || await preparePhoto(src);
  if (requested !== imageRequest) return;
  if (!ready) {
    renderSceneDetail(`${key}:missing`, `<p class="scene-detail-title">${style.name}</p><p class="scene-detail-label">Stilbild derzeit nicht verfügbar.</p>`);
    return;
  }
  replaceScene(key, () => {
    sceneImage.src = src;
    sceneImage.dataset.style = style.key;
    caption.textContent = style.name;
    sceneDetail.hidden = true;
    scenePhoto.hidden = false;
  });
}

function updateSpecs() {
  specs.querySelectorAll('dd').forEach((node, index) => {
    const option = currentOption(index);
    node.textContent = option ? (index === 1 ? roomLabel(option) : option.name) : 'Offen';
  });
}

function card(option, step) {
  const checked = step.multiple ? selected[stepIndex].includes(option.key) : selected[stepIndex] === option.key;
  const art = option.image
    ? `<img class="tile-image" src="${asset(option.image, true)}" alt="" decoding="async">`
    : option.icon ? `<span class="tile-symbol"><svg viewBox="0 0 72 60" aria-hidden="true"><path d="${option.icon}"/></svg></span>` : '';
  const tile = `<label class="choice">
    <input type="${step.multiple ? 'checkbox' : 'radio'}" name="choice${stepIndex}" value="${option.key}" ${checked ? 'checked' : ''}>
    <span class="tile">${art}<span class="tile-copy"><strong>${option.name}</strong>${option.detail ? `<small>${option.detail}</small>` : ''}<span class="indicator" aria-hidden="true"></span></span></span>
  </label>`;
  if (option.key !== 'besondere-kuechengeraete') return tile;
  return `<div class="device-choice">${tile}
    <label class="premium-device" ${checked ? '' : 'hidden'}>
      <input type="checkbox" name="premium-devices" ${premiumDevices ? 'checked' : ''}>
      <span><strong>Premium-Marken gewünscht</strong><small>Zum Beispiel Gaggenau oder V-ZUG.</small></span>
    </label>
  </div>`;
}

const contactFields = `<fieldset class="contact">
  <legend>Ihre Kontaktdaten</legend>
  <div class="fields">
    <label class="field">Name<input name="name" autocomplete="name" maxlength="150" required></label>
    <label class="field">E-Mail<input name="email" type="email" autocomplete="email" maxlength="254" required></label>
    <label class="field">Telefon<input name="phone" type="tel" autocomplete="tel" maxlength="40" required></label>
    <label class="field">PLZ<input name="zip" inputmode="numeric" autocomplete="postal-code" pattern="[0-9]{5}" title="Fünf Ziffern" maxlength="5" required></label>
    <label class="field wide">Notiz (optional)<textarea name="note" rows="2" maxlength="1500"></textarea></label>
    <label class="consent"><input name="consent" type="checkbox" required><span>Ich bestätige, dass ich hier nur Beispieldaten für die Vorschau eingebe.</span></label>
  </div>
</fieldset>`;

const brandLogo = '<img class="brand-logo" src="assets/nr-kuechen-logo.png" width="500" height="135" alt="NR Küchen">';
const showProjectExamples = true;

function matchedProjects() {
  const [style, room, material, extras] = selected;
  const { limit, weights } = referenceRules;
  const withIsland = hasIsland();
  const rule = curatedCombinations.find((entry) =>
    entry.style === style && entry.room === (withIsland ? 'island' : room) && entry.material === material);

  const curated = (rule?.references ?? []).flatMap(({ project, photos }) => {
    const entry = projectLibrary.find(({ slug }) => slug === project);
    return entry ? [{ ...entry, photos: photos?.length ? photos : entry.photos, curated: true }] : [];
  });

  const roomScore = ({rooms = []}) => Number(rooms.includes(room)) + Number(withIsland && rooms.includes('island'));
  const score = (project) =>
    (project.materials?.includes(material) ? weights.material : 0) +
    (project.extras?.filter((key) => extras.includes(key)).length ?? 0) * weights.extra;
  const ranked = projectLibrary
    .filter(({ styles }) => styles.includes(style))
    .sort((first, second) => roomScore(second) - roomScore(first) || score(second) - score(first));
  const unique = new Map();
  for (const project of [...curated, ...ranked]) {
    if (!unique.has(project.slug)) unique.set(project.slug, project);
    if (unique.size === limit) break;
  }
  return [...unique.values()];
}

const projectOrigin = 'https://www.nr-kuechen.de';
const photoSource = (slug, photo) => /^(https:\/\/|assets\/)/.test(photo)
  ? photo : `${projectOrigin}/media/pages/einbaukuechen/${encodeURIComponent(slug)}/${photo}`;

function projectGallery(projects) {
  const room = currentOption(1);
  const escape = (value) => value.replace(/[&<>"']/g, (character) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[character]);
  const material = currentOption(2);
  const title = projects.length ? 'Küchenprojekte als Beispiele' : 'Weitere Küchen entdecken';
  const matchLabel = ({ curated, styles, rooms, materials, extras }) => {
    const matchesForm = rooms?.includes(room.key);
    const matchesIsland = hasIsland() && rooms?.includes('island');
    const matches = [
      ...(styles.includes(selected[0]) ? [currentOption(0).name] : []),
      ...(matchesForm ? [matchesIsland ? roomLabel(room) : room.name] : matchesIsland ? ['Kochinsel'] : []),
      ...(materials?.includes(material.key) ? [material.name] : []),
      ...steps[3].options.filter(({key}) => selected[3].includes(key) && extras?.includes(key)).map(({name}) => name)
    ];
    if (matches.length > 1) return `Passt zu Ihrer Auswahl: ${matches.join(' · ')}`;
    if (curated) return 'Für Ihre Auswahl zusammengestellt';
    return `Stilreferenz: ${currentOption(0).name}`;
  };
  return `<section class="project-gallery" aria-labelledby="project-heading">
    <div class="print-brand">${brandLogo}</div>
    <h2 id="project-heading">${title}</h2>
    ${projects.length ? '<p class="project-gallery-intro">Wie wirken Ihre Ideen in einer fertigen Küche? Entdecken Sie Projekte, die Ihren Stil, Ihre Küchenform oder Details Ihrer Wunsch-Ausstattung aufgreifen. Zu jedem Beispiel finden Sie Angaben zu Materialien, Ausstattung und Projektbudget.</p>' : '<p class="project-gallery-intro">Zu dieser Auswahl ist derzeit kein Projekt hinterlegt. Leo Vogel bespricht gern mit Ihnen, wie sich Ihre Wünsche umsetzen lassen.</p>'}
    <div class="project-list">${projects.map((project) => {
      const { slug, title, location, feature, photos, budget } = project;
      return `<article class="project-card">
        <div class="project-photos">
          ${photos.map((photo, index) => `<img src="${escape(photoSource(slug, photo))}" alt="${index === 0 ? '' : 'Weitere Ansicht: '}${escape(title)}" decoding="async">`).join('')}
        </div>
        <div class="project-description">
          <p class="project-match">${escape(matchLabel(project))}</p>
          <h3>${escape(title)}</h3>
          <p class="project-location">${escape(location)}</p>
          <p>${escape(feature)}</p>
          ${budget ? `<p class="project-budget"><strong>Projektbudget</strong> ${escape(budget)}</p>` : ''}
          <a class="project-detail-link" href="${projectOrigin}/kueche/${encodeURIComponent(slug)}" aria-label="Projekt ansehen: ${escape(title)}" target="_blank" rel="noopener">Projekt ansehen</a>
        </div>
      </article>`;
    }).join('')}</div>
  </section>`;
}

const advisor = {
  name: 'Leo Vogel',
  role: 'Schreinermeister · Küchenberatung',
  email: 'l.vogel@neue-raeume.de',
  phone: '+49 151 42089682',
  phoneHref: '+4915142089682'
};

function advisorCard() {
  return `<div class="result-contact">
    <img src="assets/leo-vogel.webp" width="860" height="572" alt="">
    <div class="advisor-details">
      <strong>${advisor.name}</strong>
      <p>${advisor.role}</p>
      <span>E-Mail: <a href="mailto:${advisor.email}">${advisor.email}</a></span>
      <span>Telefon: <a href="tel:${advisor.phoneHref}">${advisor.phone}</a></span>
    </div>
  </div>`;
}

const productLines = {
  manufaktur: { name: 'MANUFAKTUR', price: 'Preis auf Anfrage' },
  pro: { name: 'PRO', price: '25.000–35.000 €', materials: ['keramik', 'edelstahl'], extras: ['speisekammertuer', 'deckenhohe-schraenke'] },
  pure: { name: 'PURE', price: '18.000–23.000 €' }
};

function productLineFor(material, extras, front, wantsPremiumDevices) {
  const monoblock = extras.some(({key}) => key === 'monoblock');
  const manufactureChoices = [material.key === 'stein', monoblock, wantsPremiumDevices, front?.key === 'exklusiv']
    .filter(Boolean).length;
  if (manufactureChoices >= 2 || (monoblock && material.key === 'keramik')) return productLines.manufaktur;
  if (manufactureChoices === 1 || material.key === 'eiche') return productLines.pro;

  const { pro, pure } = productLines;
  if (front?.key === 'matt' || pro.materials.includes(material.key) || extras.some(({key}) => pro.extras.includes(key))) return pro;
  if (material.key === 'multiplex') return pure;
  return pro;
}

function productLineResult(line, material, room) {
  const hasRange = line.price !== 'Preis auf Anfrage';
  const expandedPureLayout = line === productLines.pure && hasIsland() && ['u', 'two-line'].includes(room.key);
  const rangeCaption = expandedPureLayout
    ? 'Unverbindliche Orientierung für kompakte PURE-Küchen.'
    : 'Ihr unverbindlicher preislicher Orientierungsrahmen.';
  return `<section class="result-section result-section-separated" aria-labelledby="result-line">
    <h2 id="result-line">Unsere Empfehlung</h2>
    <div class="result-line">
      <p>Passend zu Ihren Wünschen und Anforderungen empfehlen wir Ihnen:</p>
      <p class="result-line-name"><strong>Produktlinie ${line.name}</strong></p>
      <p class="result-line-price">${line.price}</p>
      ${hasRange ? `<p class="result-line-caption">${rangeCaption}</p>` : ''}
      ${expandedPureLayout ? '<p>Bei Ihrer Küchenform mit Kochinsel kann das Budget je nach Maßen und Umfang darüber liegen.</p>' : ''}
      <p>Den individuellen Preis für Ihre Küche ermitteln wir im Rahmen einer persönlichen Küchenplanung. Dabei berücksichtigen wir Ihre räumlichen Gegebenheiten, Materialwünsche und individuellen Ausstattungsdetails.</p>
      ${planningNotes['custom-features'].length ? '<p>Die ausgewählten Maßanfertigungen kalkulieren wir separat.</p>' : ''}
      ${material.key === 'eiche' ? '<p>Die Arbeitsplatte aus Massivholz prüfen wir im Beratungsgespräch gesondert.</p>' : ''}
    </div>
  </section>`;
}

function result() {
  const style = currentOption(0);
  const room = currentOption(1);
  const material = currentOption(2);
  const extras = steps[3].options.filter(({key}) => selected[3].includes(key));
  const front = frontOptions.find(({key}) => planningNotes['front-finish'].includes(key));
  const line = productLineFor(material, extras, front, premiumDevices);
  const equipment = extras.map(({key, name, resultLabel}) =>
    key === 'besondere-kuechengeraete' && premiumDevices
      ? 'Besondere Küchengeräte gewünscht, bevorzugt Premium-Marken'
      : resultLabel ?? name);
  const notes = [
    ['Projekttyp', planningNotes['project-type']],
    ['Besondere Raumgegebenheiten', planningNotes['room-features']], ['Individuelle Maßanfertigungen', planningNotes['custom-features']]
  ].filter(([, values]) => values.length).map(([label, values]) => [label, values.join(', ')]);
  const choices = [
    ['Stil', style.name], ['Raumform', roomLabel(room)], ['Arbeitsplatte', material.name],
    ...(front ? [['Fronten', front.name]] : []),
    ['Ausstattung', equipment.join(', ') || 'Keine Extras ausgewählt'],
    ['Zeitplan', currentOption(4).name], ...notes
  ];
  return `<article class="planning-summary">
    <div class="print-brand">${brandLogo}<span>Küchenmanufaktur · Schwäbisch Hall</span></div>
    <h1 tabindex="-1">Ihr individuelles Küchenprojekt</h1>
    <p class="intro">Eine erste Orientierung für Ihre neue Küche – abgestimmt auf Ihre Wünsche und Vorstellungen.</p>
    <dl class="result-selection" aria-label="Ihre Auswahl">${choices.map(([label, value]) => `<div><dt>${label}</dt><dd>${value}</dd></div>`).join('')}</dl>
    ${productLineResult(line, material, room)}
    <section class="result-section result-section-separated" aria-labelledby="result-next">
      <h2 id="result-next">Wie geht es weiter?</h2>
      <p>In den nächsten Tagen melden wir uns telefonisch bei Ihnen, um gemeinsam Ihre Wünsche, erste Gestaltungsmöglichkeiten und den weiteren Ablauf Ihrer Küchenplanung zu besprechen.</p>
    </section>
    <section class="result-section" aria-labelledby="result-advice">
      <h2 id="result-advice">Ihr persönlicher Ansprechpartner</h2>
      <p>Wenn Sie bereits vorab Fragen haben oder sich weitere Inspirationen und Einblicke in realisierte Küchenprojekte wünschen, steht Ihnen Leo Vogel gerne zur Verfügung.</p>
      ${advisorCard()}
      <a class="primary advisor-action" href="https://www.nr-kuechen.de/terminanfrage">Persönlichen Beratungstermin vereinbaren</a>
    </section>
    ${showProjectExamples ? `<hr class="result-divider">${projectGallery(matchedProjects())}` : ''}
    <button type="button" class="secondary restart" data-result="restart">Neu planen</button>
  </article>`;
}

function render() {
  workspace.dataset.view = completed ? 'result' : stepIndex === 4 ? 'contact' : '';
  progress.hidden = completed;
  progress.innerHTML = steps.map((step, index) =>
    `<button type="button" class="step-mark${completed || index < stepIndex ? ' complete' : ''}" data-index="${index}" aria-label="Schritt ${index + 1}: ${step.name}" ${!completed && index === stepIndex ? 'aria-current="step"' : ''} ${completed || index > farthest ? 'disabled' : ''}>0${index + 1} <span>${step.short}</span></button>`
  ).join('');

  next.closest('.actions').hidden = completed;
  back.disabled = stepIndex === 0;
  next.disabled = !completed && !steps[stepIndex].multiple && !selected[stepIndex];
  next.type = !completed && stepIndex === 4 ? 'submit' : 'button';
  next.textContent = stepIndex === 4 ? 'Empfehlung anzeigen' : 'Weiter';

  if (completed) {
    stage.innerHTML = result();
  } else {
    const step = steps[stepIndex];
    const options = step.options.filter(({key}) => key !== 'monoblock' || hasIsland());
    stage.innerHTML = heading(`0${stepIndex + 1} / 05 — ${step.name}`, step.heading, step.intro) +
      `<div class="choices" role="group" aria-label="${step.name}">${options.map((option) => card(option, step)).join('')}</div>` +
      (planningFields[stepIndex]?.() ?? '') + (stepIndex === 4 ? contactFields : '');

    if (stepIndex === 4) {
      for (const [name, value] of Object.entries(contact)) {
        const field = form.elements.namedItem(name);
        if (field.type === 'checkbox') field.checked = value;
        else field.value = value;
      }
    }
  }
}

stage.addEventListener('click', ({target}) => {
  const clearFront = target.closest('.front-clear');
  if (clearFront) {
    const field = clearFront.closest('fieldset');
    const chosen = field.querySelector('input:checked');
    planningNotes['front-finish'] = [];
    if (chosen) {
      chosen.checked = false;
      chosen.focus();
    }
    clearFront.hidden = true;
    return;
  }
  if (!target.closest('[data-result="restart"]')) return;
  completed = false;
  premiumDevices = false;
  farthest = 0;
  equipmentOrder.clear();
  for (const key of Object.keys(planningNotes)) planningNotes[key] = [];
  selected.splice(0, 5, 'holz', null, null, [], null);
  updateSpecs();
  navigate(0);
});

function navigate(index) {
  stepIndex = index;
  farthest = Math.max(farthest, index);
  render();
  showScene();
  stage.scrollTop = 0;
  stage.querySelector('h1').focus({preventScroll: true});
  if (!mobile.matches) window.scrollTo({top: 0});

  stageAnimation?.cancel();
  if (!reducedMotion.matches && typeof stage.animate === 'function') {
    const initial = index === 4 ? { opacity: .6 } : { opacity: .6, transform: 'translateY(5px)' };
    stageAnimation = stage.animate([initial, { opacity: 1, transform: 'none' }], {
      duration: 200, easing: 'ease-out'
    });
  }
}

form.addEventListener('change', (event) => {
  const input = event.target;
  if (input.name === 'premium-devices') {
    premiumDevices = input.checked;
    return;
  }
  const planningField = input.closest('.project-type');
  if (planningField && Object.hasOwn(planningNotes, input.name)) {
    planningNotes[input.name] = [...planningField.querySelectorAll('input:checked')].map(({value}) => value);
    if (input.name === 'front-finish') planningField.querySelector('.front-clear').hidden = false;
    if (input.name === 'kitchen-island') {
      if (!hasIsland()) {
        selected[3] = selected[3].filter((key) => key !== 'monoblock');
        equipmentOrder.delete('monoblock');
      }
      updateSpecs();
      showScene();
    }
    return;
  }
  if (!input.name.startsWith('choice')) return;
  if (steps[stepIndex].multiple) {
    selected[stepIndex] = [...stage.querySelectorAll('.choice input:checked')].map(({value}) => value);
    if (input.checked) equipmentOrder.add(input.value);
    else equipmentOrder.delete(input.value);
    if (input.value === 'besondere-kuechengeraete') {
      const premiumOption = input.closest('.device-choice').querySelector('.premium-device');
      premiumOption.hidden = !input.checked;
      if (!input.checked) {
        premiumDevices = false;
        premiumOption.querySelector('input').checked = false;
      }
    }
  } else {
    selected[stepIndex] = input.value;
  }
  next.disabled = false;
  updateSpecs();
  if (stepIndex < 4) showScene();
});

form.addEventListener('input', ({target}) => {
  if (target.closest('.contact')) contact[target.name] = target.type === 'checkbox' ? target.checked : target.value;
});

progress.addEventListener('click', ({target}) => {
  const marker = target.closest('[data-index]');
  if (marker) navigate(Number(marker.dataset.index));
});
back.addEventListener('click', () => navigate(stepIndex - 1));
next.addEventListener('click', () => {
  if (stepIndex < 4) navigate(stepIndex + 1);
});
form.addEventListener('submit', (event) => {
  event.preventDefault();
  if (stepIndex !== 4 || !selected[4]) return;
  for (const key of Object.keys(contact)) delete contact[key];
  completed = true;
  navigate(4);
});

const mobile = window.matchMedia('(max-width: 900px)');
const visualViewport = window.visualViewport;
let restingViewport = visualViewport?.height ?? 0;
let viewportWidth = window.innerWidth;
function fitViewport() {
  const currentField = document.activeElement;
  const editing = currentField?.matches('.field input, .field textarea');
  if (!editing || viewportWidth !== window.innerWidth) restingViewport = visualViewport.height;
  viewportWidth = window.innerWidth;
  const hasKeyboard = mobile.matches && editing && restingViewport - visualViewport.height > 90;
  document.body.classList.toggle('keyboard', hasKeyboard);
  if (mobile.matches) document.body.style.setProperty('--viewport', `${visualViewport.height}px`);
  else document.body.style.removeProperty('--viewport');
  if (hasKeyboard) requestAnimationFrame(() => currentField.scrollIntoView({block: 'nearest'}));
}
if (visualViewport) {
  visualViewport.addEventListener('resize', fitViewport);
  mobile.addEventListener('change', fitViewport);
  form.addEventListener('focusin', fitViewport);
  form.addEventListener('focusout', () => requestAnimationFrame(fitViewport));
  fitViewport();
}

window.addEventListener('load', () => {
  const preload = () => steps[0].options.slice(1).forEach(({image}) => { new Image().src = asset(image); });
  if (window.requestIdleCallback) requestIdleCallback(preload, {timeout: 1500});
  else setTimeout(preload, 240);
}, {once: true});

render();
