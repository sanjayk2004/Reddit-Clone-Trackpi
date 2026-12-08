
const $ = s => document.querySelector(s);

const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);

const fmt = n => n >= 1000 ? `${(n / 1000).toFixed(1).replace('.0', '')}K` : n;

const ago = m =>
  m < 1    ? 'just now' :
  m < 60   ? `${m}m ago` :
  m < 1440 ? `${Math.floor(m / 60)}h ago` :
             `${Math.floor(m / 1440)}d ago`;

const findPost = el => posts.find(p => p.id === Number(el.closest('.post').dataset.id));

const svg  = inner => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${inner}</svg>`;
const path = d => `<path d="${d}"/>`;

const ico = {
  up:     svg(path('M9 18v-6H5l7-7 7 7h-4v6H9z')),
  down:   svg(path('M15 6v6h4l-7 7-7-7h4V6h6z')),
  chat:   svg(path('M12 3a9 9 0 00-7.8 13.5L3 21l4.5-1.2A9 9 0 1012 3z')),
  search: svg(path('M11 4a7 7 0 100 14 7 7 0 000-14zM16 16l4 4')),
  image:  svg(path('M4 4h16v16H4zM4 16l5-5 4 4 3-3 4 4')),
  video:  svg(path('M12 3a9 9 0 100 18 9 9 0 000-18zM10 8l6 4-6 4z')),
  share:  svg(
    '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/>' +
    path('M8.59 13.51l6.83 3.98M15.41 6.51l-6.82 3.98')
  )
};

ico.share = `
  <span class="s-web">${ico.share}</span>
  <span class="s-mob">${svg(path('m15 17 5-5-5-5') + path('M4 18v-2a4 4 0 0 1 4-4h12'))}</span>`;


const state = {
  view: 'home',
  tab: 'foryou',
  community: null,
  query: '',
  joined: new Set(['webdev', 'books'])
};

let toastTimer;


function toast(message) {
  $('#toast').textContent = message;

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => $('#toast').textContent = '', 2500);
}


function visiblePosts() {
  const q = state.query.toLowerCase();

  const list = posts.filter(p =>
    `${p.title} ${p.body} r/${p.community}`.toLowerCase().includes(q) &&
    (state.tab !== 'following' || state.joined.has(p.community)) &&
    (!state.community || p.community === state.community) &&
    (state.view !== 'explore' || !state.joined.has(p.community)) &&
    (state.view !== 'mine' || p.user === 'you') &&
    (state.view !== 'saved' || p.saved)
  );

  if (state.view === 'popular') list.sort((a, b) => b.score - a.score);
  if (state.view === 'all')     list.sort((a, b) => a.age - b.age);

  return list;
}

function commentHTML(c, i) {
  const v = c.vote || 0;

  return `
    <li data-i="${i}">
      <img class="cavatar" src="${c.avatar || 'assets/icons/logo.webp'}" alt="">

      <div class="cbody">
        <div>
          <b>${esc(c.user)}</b>
          <span class="muted">• ${ago(c.age)}</span>
        </div>

        <p>${esc(c.text)}</p>

        <div class="cact">
          <span class="votes">
            <button data-act="cup" aria-label="Upvote comment" aria-pressed="${v === 1}">${ico.up}</button>
            <output>${c.score + v}</output>
            <button data-act="cdown" aria-label="Downvote comment" aria-pressed="${v === -1}">${ico.down}</button>
          </span>

          <button data-act="reply">${ico.chat} Reply</button>
          <button data-act="share">${ico.share} Share</button>
          <button aria-label="More">⋯</button>
        </div>
      </div>
    </li>`;
}

function postHTML(p) {
  const vote = p.vote || 0;

  return `
    <article class="card post" id="post-${p.id}" data-id="${p.id}">

      <header>
        <span class="icon">${logo(p.community)}</span>

        <div>
          <b>r/${p.community}</b>
          <small>u/${p.user}, ${ago(p.age)}</small>
        </div>

        <button class="btn join" data-join="${p.community}">
          ${state.joined.has(p.community) ? 'Joined' : 'Join'}
        </button>

        <details class="menu">
          <summary class="btn" aria-label="More options">
            <span class="d-web">⋯</span>
            <svg class="ic d-mob" viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="12" cy="5" r="1.6" fill="currentColor"/>
              <circle cx="12" cy="12" r="1.6" fill="currentColor"/>
              <circle cx="12" cy="19" r="1.6" fill="currentColor"/>
            </svg>
          </summary>

          <div class="drop">
            <button data-act="save">${p.saved ? 'Unsave' : 'Save'} post</button>
            <button data-act="hide">Hide post</button>
          </div>
        </details>

        <button class="btn" data-act="hide" aria-label="Hide post">✕</button>
      </header>

      <h2>${esc(p.title)}</h2>
      <p>${esc(p.body)}</p>

      ${p.image ? `
        <div class="media">
          <img src="${p.image}" alt="Illustration for: ${esc(p.title)}">
        </div>` : ''}

      <div class="actions">
        <span class="votes">
          <button data-act="up" aria-label="Upvote" aria-pressed="${vote === 1}">${ico.up}</button>
          <output>${fmt(p.score + vote)}</output>
          <button data-act="down" aria-label="Downvote" aria-pressed="${vote === -1}">${ico.down}</button>
        </span>

        <button data-act="comments" aria-expanded="${!!p.open}">
          ${ico.chat} ${fmt(p.comments.length)}
        </button>

        <button data-act="share" aria-label="Share">
          ${ico.share}<span class="lbl">Share</span>
        </button>
      </div>

      ${p.open ? `
        <section class="comments">

          <form class="composer">
            <textarea name="comment" rows="2" aria-label="Add a comment" placeholder="Join the conversation" maxlength="500"></textarea>

            <div class="tools">
              <span class="tl">${ico.image}${ico.video}<b>GIF</b><span>Aa</span></span>

              <span class="tl">
                <button type="reset" class="btn cancel">Cancel</button>
                <button class="btn primary">Comment</button>
              </span>
            </div>
          </form>

          <div class="csort">
            <span>Sort by: <b>Best ▾</b></span>

            <label class="csearch">
              ${ico.search}
              <input placeholder="Search Comments" aria-label="Search comments">
            </label>
          </div>

          <ul>${p.comments.map(commentHTML).join('')}</ul>

        </section>` : ''}

    </article>`;
}


/* =====================================================
   FEED: RENDERING
===================================================== */

function render() {
  const list = visiblePosts();

  $('#feed').innerHTML = list.map(postHTML).join('');
  $('#empty').hidden = list.length > 0;

  const names = {
    home: 'Home',
    popular: 'Popular',
    explore: 'Explore new communities',
    all: 'All posts, newest first',
    mine: 'My posts',
    saved: 'Saved posts'
  };

  $('#heading').textContent = state.community ? `r/${state.community}` : names[state.view];

  document.querySelectorAll('[data-view]').forEach(b =>
    b.toggleAttribute('aria-current', !state.community && b.dataset.view === state.view)
  );
}

function renderCommunities() {
  const names = Object.keys(icons);

  $('#communities').innerHTML = names
    .map(n => `<button data-community="${n}">${logo(n)} r/${n}</button>`)
    .join('');

  $('#popular').innerHTML = names
    .slice(0, 4)
    .map(n => `
      <div class="row spread">
        <span>${logo(n)} r/${n}</span>
        <button class="btn" data-join="${n}">${state.joined.has(n) ? 'Joined' : 'Join'}</button>
      </div>`)
    .join('');
}


function closeNav() {
  $('#left').classList.remove('open');
  $('#menuBtn').setAttribute('aria-expanded', 'false');
}

function setView(view, community = null, query = '') {
  Object.assign(state, { view, community, query });

  $('#search').value = query;

  closeNav();
  render();
}


const showPanel    = open => $('#panel').hidden = !open;
const insideSearch = el => el.closest?.('.search');

function ask() {
  const words = $('#search').value.toLowerCase().match(/\w{4,}/g) || [];

  if (!words.length) return toast('Type a question first');

  const match = words.find(w =>
    posts.some(p => `${p.title} ${p.body} ${p.community}`.toLowerCase().includes(w))
  );

  setView('home', null, match || $('#search').value);
  showPanel(false);
}

$('#search').addEventListener('focus', () => showPanel(true));
$('#search').addEventListener('click', () => showPanel(true));
$('#search').addEventListener('keydown', e => { if (e.key === 'Enter') showPanel(false); });
$('#search').addEventListener('input', e => {
  state.query = e.target.value.trim();
  render();
});

document.addEventListener('focusin', e => { if (!insideSearch(e.target)) showPanel(false); });
document.addEventListener('click',   e => { if (!insideSearch(e.target)) showPanel(false); });

document.querySelectorAll('.ask').forEach(b => b.addEventListener('click', ask));

$('#panel').addEventListener('click', e => {
  if (e.target.closest('[data-q], [data-community]')) showPanel(false);
});


$('#chat').addEventListener('submit', e => {
  e.preventDefault();

  const text = e.target.elements.msg.value.trim();
  if (!text) return toast('Write a message first');

  const line = document.createElement('p');
  line.textContent = `You: ${text}`;

  e.target.before(line);
  e.target.reset();
});


async function share(p) {
  const url   = `${location.href.split('#')[0]}#post-${p.id}`;
  const touch = matchMedia('(pointer: coarse)').matches;

  try {
    if (touch && navigator.share) {
      return await navigator.share({ title: p.title, url });
    }

    await navigator.clipboard.writeText(url);
    toast('Link copied');

  } catch (error) {
    if (error.name === 'AbortError') return;

    const box = document.createElement('textarea');
    box.value = url;
    document.body.append(box);
    box.select();

    const ok = document.execCommand('copy');
    box.remove();

    if (ok) toast('Link copied');
    else prompt('Copy this link:', url);
  }
}


function themeLabel() {
  const dark = document.documentElement.dataset.theme === 'dark';

  $('#themeBtn').textContent = dark ? '☀️' : '🌙';
  $('#themeBtn').setAttribute('aria-label', `Switch to ${dark ? 'light' : 'dark'} mode`);
}

$('#themeBtn').addEventListener('click', () => {
  const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';

  document.documentElement.dataset.theme = next;
  store.set(next);
  themeLabel();
});


document.addEventListener('click', e => {

  // Close any open dropdown when clicking outside it
  document.querySelectorAll('.menu[open]').forEach(m => {
    if (!m.contains(e.target)) m.open = false;
  });

  const b = e.target.closest('button');
  if (!b) return;

  const { view, community, join, q, act, tab, toast: msg } = b.dataset;

  // Feed tabs
  if (tab) {
    state.tab = tab;
    document.querySelectorAll('[data-tab]').forEach(t => t.setAttribute('aria-pressed', t === b));
    return render();
  }

  // Sidebar and search shortcuts
  if (view)      return setView(view);
  if (community) return setView('home', community);
  if (q)         return setView('home', null, q);

  if (msg) {
    const m = b.closest('.menu');
    if (m) m.open = false;
    return toast(msg);
  }

  // Join / leave community
  if (join) {
    const had = state.joined.delete(join);
    if (!had) state.joined.add(join);

    toast(`${had ? 'Left' : 'Joined'} r/${join}`);
    renderCommunities();
    return render();
  }

  if (!act) return;

  // Profile menu actions
  if (act === 'mine' || act === 'saved') {
    b.closest('details').open = false;
    return setView(act);
  }

  if (act === 'reset') {
    store.set(null);
    document.documentElement.dataset.theme = systemTheme();
    themeLabel();
    return toast('Using system theme');
  }

  if (act === 'theme') return $('#themeBtn').click();

  // Post and comment actions
  const p = findPost(b);
  const c = b.closest('li') && p.comments[b.closest('li').dataset.i];

  if (act === 'share') return share(p);
  if (act === 'reply') return $(`#post-${p.id} [name="comment"]`).focus();

  if (act === 'cup' || act === 'cdown') {
    const value = act === 'cup' ? 1 : -1;
    c.vote = c.vote === value ? 0 : value;
  }

  if (act === 'up' || act === 'down') {
    const value = act === 'up' ? 1 : -1;
    p.vote = p.vote === value ? 0 : value;
  }

  if (act === 'comments') p.open = !p.open;

  if (act === 'save') {
    p.saved = !p.saved;
    toast(p.saved ? 'Post saved' : 'Post unsaved');
  }

  if (act === 'hide') {
    posts.splice(posts.indexOf(p), 1);
    toast('Post hidden until refresh');
  }

  render();

  // Keep keyboard position
  if (!c) $(`#post-${p.id} [data-act="${act}"]`)?.focus();
});




$('#feed').addEventListener('submit', e => {
  e.preventDefault();

  const text = e.target.elements.comment.value.trim();
  if (!text) return toast('Write a comment first');

  findPost(e.target).comments.push({
    user: 'you',
    avatar: 'assets/icons/me.png',
    age: 0,
    score: 1,
    text
  });

  render();
  toast('Comment added');
});


$('#menuBtn').addEventListener('click', e => {
  const mobile = matchMedia('(max-width: 768px)').matches;

  const open = mobile
    ? $('#left').classList.toggle('open')
    : !document.body.classList.toggle('collapsed');

  e.currentTarget.setAttribute('aria-expanded', open);
});

$('#createBtn').addEventListener('click', () => {
  $('#postForm').reset();
  $('.error').textContent = '';
  $('#modal').showModal();
});

$('#cancel').addEventListener('click', () => $('#modal').close());

// Close when clicking the backdrop
$('#modal').addEventListener('click', e => {
  if (e.target === e.currentTarget) e.currentTarget.close();
});

$('#postForm').addEventListener('submit', e => {
  e.preventDefault();

  // form.title is a built-in property, so read from elements
  const title = e.target.elements.title.value.trim();
  const body  = e.target.elements.body.value.trim();

  if (!title || !body) {
    return $('.error').textContent = 'Enter both a title and a description.';
  }

  posts.unshift({
    id: Date.now(),
    community: 'webdev',
    user: 'you',
    age: 0,
    score: 1,
    title,
    body,
    comments: []
  });

  $('#modal').close();
  setView('home');
  toast('Published to r/webdev');
});


document.addEventListener('keydown', e => {
  if (e.key !== 'Escape') return;

  showPanel(false);
  document.querySelectorAll('.menu[open]').forEach(m => m.open = false);
  closeNav();
});


$('.bottom [data-act="you"]').addEventListener('click', e => {
  e.stopPropagation();

  const m = $('.me');
  m.open = !m.open;
});

$('.fab').addEventListener('click', e => {
  e.stopPropagation();
  $('#createBtn').click();
});


themeLabel();
renderCommunities();
render();

if (location.hash.startsWith('#post-')) {
  document.getElementById(location.hash.slice(1))?.scrollIntoView();
}