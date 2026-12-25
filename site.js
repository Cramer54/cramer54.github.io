// Turns content.js into the page. You should not need to edit this file.
if (typeof SITE !== 'undefined') {
  const $ = id => document.getElementById(id);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const all = (list, f) => (list || []).map(f).join('');
  const S = SITE, L = S.links || {};

  document.title = S.name;
  $('name').textContent = S.name; $('role').textContent = S.role; $('intro').textContent = S.intro;
  if (S.photo) $('name').insertAdjacentHTML('beforebegin', `<img class="me" src="${esc(S.photo)}" alt="Photo of ${esc(S.name)}">`);

  const web = [['LinkedIn', L.linkedin], ['Google Scholar', L.scholar], ['GitHub', L.github], ['ORCID', L.orcid], ['Quora', L.quora]].filter(x => x[1]);
  $('links').innerHTML = (L.resume ? `<a class="cv" href="${esc(L.resume)}">Resume (PDF)</a>` : '')
    + (L.email ? `<a href="mailto:${esc(L.email)}">Email</a>` : '') + all(web, ([n, u]) => `<a href="${esc(u)}">${n}</a>`);
  $('contactLine').innerHTML = [L.email && `<a href="mailto:${esc(L.email)}">${esc(L.email)}</a>`, ...web.map(([n, u]) => `<a href="${esc(u)}">${n}</a>`)].filter(Boolean).join(' &nbsp; ');
  $('updated').textContent = S.updated ? `Last updated ${S.updated}.` : '';

  if ((S.news || []).length) $('newsList').innerHTML = all(S.news, n => `<div><b>${esc(n.date)}</b><p>${esc(n.text)}</p></div>`);
  else $('news').hidden = true;

  $('researchList').innerHTML = all(S.research, r => {
    const side = r.image ? `<figure><img src="${esc(r.image)}" alt="${esc(r.caption || r.title)}"><figcaption>${esc(r.caption)}</figcaption></figure>`
      : (r.numbers || []).length ? `<dl>${all(r.numbers, n => `<div><dt class="big">${esc(n.value)}</dt><dd>${esc(n.label)}</dd></div>`)}</dl>` : '';
    return `<article class="job${side ? '' : ' solo'}"><div><h3>${esc(r.title)}</h3><p>${esc(r.text)}</p>${r.link ? `<p><a href="${esc(r.link)}">Read more</a></p>` : ''}</div>${side}</article>`;
  });

  if ((S.software || []).length) $('softwareList').innerHTML = all(S.software, p => `<article class="job solo"><div><h3>${esc(p.title)}</h3><p>${esc(p.text)}</p>${p.link ? `<p><a href="${esc(p.link)}">See the code on GitHub</a></p>` : ''}</div></article>`);
  else $('software').hidden = true;

  const me = esc(S.myNameInPapers), bold = a => me ? esc(a).split(me).join(`<b>${me}</b>`) : esc(a);
  $('paperList').innerHTML = all(S.publications, p => `<li><h3>${p.link ? `<a href="${esc(p.link)}">${esc(p.title)}</a>` : esc(p.title)}</h3><p>${bold(p.authors)}</p><p><i>${esc(p.venue)}</i>${p.year ? ', ' + esc(p.year) : ''}${p.status ? `<span class="tag">${esc(p.status)}</span>` : ''}</p></li>`);
  $('jobList').innerHTML = all(S.experience, j => `<div class="row"><b>${esc(j.when)}</b><div><h3>${esc(j.what)}</h3><p>${esc(j.where)}</p>${j.note ? `<p>${esc(j.note)}</p>` : ''}</div></div>`);
  $('skillList').innerHTML = all(S.skills, s => `<div class="row"><b>${esc(s.area)}</b><p>${esc(s.items)}</p></div>`);
  $('winList').innerHTML = all(S.achievements, a => `<li>${esc(a)}</li>`);
}
