const tabs = document.querySelectorAll('.nav-btn');
const panels = document.querySelectorAll('.tab-panel');

for (const tab of tabs) {
  tab.addEventListener('click', () => {
    tabs.forEach((btn) => btn.classList.remove('active'));
    panels.forEach((panel) => panel.classList.remove('active'));
    tab.classList.add('active');
    document.getElementById(tab.dataset.tab)?.classList.add('active');
  });
}

document.querySelector('[data-favorite]')?.addEventListener('click', (event) => {
  const isSaved = event.currentTarget.textContent.includes('Saved');
  event.currentTarget.textContent = isSaved ? '♡ Favorite' : '♥ Saved';
});

const pairings = {
  Horror: ['The House of the Devil', 'Slow-burn dread meets analog panic under neon dusk.'],
  'Sci-Fi': ['Repo Man', 'Punk-fueled cosmic chaos with late-night cult voltage.'],
  Action: ['Escape from New York', 'Gritty antihero momentum built for speaker-rattling car audio.'],
  'Cult Classic': ['Phantom of the Paradise', 'Rock-opera weirdness with maximal Drive-In personality.'],
  Any: ['Near Dark', 'Dusty Americana, midnight creatures, and pure Drive-In atmosphere.'],
};

function buildPairingResult(result, movie, title, energy, isFilmOnly) {
  result.replaceChildren();

  const meta = document.createElement('p');
  meta.className = 'meta';
  meta.textContent = `Suggested pairing for ${movie}`;

  const heading = document.createElement('h3');
  heading.textContent = title;

  const description = document.createElement('p');
  description.textContent = energy;

  const projection = document.createElement('p');
  projection.textContent = isFilmOnly
    ? '35mm projection prioritized.'
    : 'Digital + 35mm suggestions included.';

  const link = document.createElement('a');
  link.className = 'btn secondary';
  link.href = 'https://www.mahoningdit.com/';
  link.target = '_blank';
  link.rel = 'noreferrer';
  link.textContent = 'Find Similar Upcoming Shows';

  result.append(meta, heading, description, projection, link);
}

document.getElementById('generator')?.addEventListener('submit', (event) => {
  event.preventDefault();
  const movie = document.getElementById('movie-input').value.trim();
  const genre = document.getElementById('genre-select').value;
  const isFilmOnly = document.getElementById('film-toggle').checked;
  const [title, energy] = pairings[genre] || pairings.Any;

  const result = document.getElementById('pairing-result');
  result.classList.remove('hidden');
  buildPairingResult(result, movie, title, energy, isFilmOnly);
});
