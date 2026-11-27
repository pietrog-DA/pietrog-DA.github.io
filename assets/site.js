{
  const page = document.body.dataset.page || '';
  const nav = [['index.html','Home','home'],['projects.html','Projects','projects'],['about.html','About me','about'],['contact.html','Contact','contact']];
  const top = document.getElementById('top');
  if (top) {
    top.className = 'top';
    top.innerHTML = '<div class="wrap"><a class="me" href="index.html">Simonpietro Guido</a><nav aria-label="Main">' +
      nav.map(([href, label, key]) => '<a href="' + href + '"' + ((key === page || (key === 'projects' && ['jobfitcheck','vanguard','wine','mancini','shark'].includes(page))) ? ' aria-current="page"' : '') + '>' + label + '</a>').join('') +
      '</nav></div>';
  }
  const foot = document.getElementById('foot');
  if (foot) {
    foot.className = 'foot band';
    foot.innerHTML = '<div class="wrap cols"><div><h2>Let\'s talk</h2><p>Open to Data Analyst and BI Analyst roles in Lisbon or remote in Portugal.</p></div>' +
      '<div class="links"><a href="https://www.linkedin.com/in/simonpietro-guido-ab1b76207">LinkedIn</a><a href="https://github.com/pietrog-DA">GitHub</a><a href="mailto:pietroguido90@gmail.com">pietroguido90@gmail.com</a></div>' +
      '<p class="small" style="color:inherit;opacity:.8;width:100%">© 2026 Simonpietro Guido · Lisbon, Portugal</p></div>';
  }
  const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const projects = [
    {h:"jobfitcheck.html",t:"JobFitCheck",w:"Solo final project · Nov 2026",d:"A job-fit coach for junior Data Analysts, built on 9,371 postings from 5 APIs.",tags:["PostgreSQL","Power BI","scikit-learn","Streamlit"]},
    {h:"vanguard.html",t:"Vanguard A/B test",w:"Team of 3 · Oct 2026",d:"Did a redesigned online process help 50,488 clients finish? Yes, but not enough to pay off.",tags:["Hypothesis testing","Streamlit","Tableau"]},
    {h:"wine.html",t:"Wine Quality Predictor",w:"Machine learning · Oct 2026",d:"Separate models for red and white wines: 90% accuracy and fewer false alarms.",tags:["scikit-learn","XGBoost"]},
    {h:"mancini.html",t:"The Mancini Effect",w:"Sports analytics · Oct 2026",d:"Does a top manager make players better? A custom rating and an Italy 2030 projection.",tags:["pandas","Seaborn"]},
    {h:"shark.html",t:"Shark Safety Checker",w:"Team project · Sep 2026",d:"A beach-safety tool built on the Global Shark Attack File.",tags:["pandas","ipywidgets"]}
  ];
  const cards = document.getElementById('cards');
  if (cards) cards.innerHTML = projects.map((c, i) =>
    '<a class="card' + (i ? '' : ' feat') + '" href="' + c.h + '">' + (c.award ? '<span class="award">' + esc(c.award) + '</span>' : '') +
    '<span class="spark" aria-hidden="true">' + [4,7,5,9,6,11,8,13].map((h, k) => '<i style="--h:' + (h + (i * 3 + k * 2) % 6) * 2 + 'px;--i:' + k + '"></i>').join('') + '</span><h3>' + esc(c.t) + '</h3><div class="who">' + esc(c.w) + '</div><p>' + esc(c.d) + '</p><div class="tags">' +
    c.tags.map(x => '<span>' + esc(x) + '</span>').join('') + '</div><span class="go">Open project</span></a>').join('');
  const here = projects.findIndex(p => p.h === page + '.html');
  const nx = document.getElementById('next');
  if (nx && here > -1) {
    const prev = projects[(here + projects.length - 1) % projects.length], next = projects[(here + 1) % projects.length];
    nx.innerHTML = '<a href="' + prev.h + '">Previous: ' + esc(prev.t) + '</a><a href="projects.html">All projects</a><a href="' + next.h + '">Next: ' + esc(next.t) + '</a>';
  }
  const grow = el => { el.style.width = el.dataset.w + '%'; };
  const io = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { grow(e.target); io.unobserve(e.target); } });
  }, { threshold: .2 }) : null;
  window.__observeFill = el => io ? io.observe(el) : grow(el);
  document.querySelectorAll('.fill').forEach(window.__observeFill);
}
