/* =========================================================================
   NEWS & COLLABORATIONS — edit only this file.
   - NEWS: most recent first. The homepage shows the first 6;
     the News page (pages/press.html) shows all of them.
   - COLLABORATORS: institutions you collaborate with in your papers.
   The entries below are EXAMPLES built from your homepage — replace/add yours.
   ========================================================================= */

const NEWS = [
  {"date": "Dec 4, 2026", "text": "We are organizing DeepXplain 2027, co-located with IJCNN 2027, which will take place in Cape Town, South Africa, on June 14–18, 2027. <a href=\"https://deepxplain.github.io\">Check it out!</a>"},
  {"date": "Nov 23, 2026", "text": "Invited talk at Leiden University on human rationale supervision for language model interpretability and alignment. Many thanks to Dr. Akrati Saxena and the ALFa research group for the invitation!"},
  {"date": "Nov 19, 2026", "text": "Visited the RHET AI Center at the University of Tübingen and participated in the networking workshop “Epistemic AI (In)Justices: Rethinking Science Communication and Global Research Collaboration.”"},
  {"date": "Nov 18, 2026", "text": "Panelist at the 7th International Forum on Global South Studies, AI & Global Justice Day, at the University of Tübingen, discussing the entangled relations between Artificial Intelligence and Water in Latin America."},
  {"date": "Oct 21, 2026", "text": "Received an Honorable Mention for Best Doctoral Thesis in Artificial and Computational Intelligence from the Brazilian Computer Society (SBC) at BRACIS 2026, recognizing outstanding doctoral research."},
  {"date": "Oct 14, 2026","text": "Invited speaker at seminar “Advances and Challenges in the Automated Study of Violence in Digital Environments,” organized by Chile’s Electoral Service (SERVEL)."},
  {"date": "Sep 25, 2026", "text": "Invited participant at the Digital Trust Council AI Trust Summit, hosted by Harvard’s Berkman Klein Center, bringing together 50 global leaders to discuss the future of Trustworthy AI."},
  {"date": "Aug 10, 2026","text": "Awarded a $10,000 AI for Public Goods (AI4PG) 2026 Grant for our project on equity-aware explainable AI for funding allocation and addressing hate speech in Latin America, selected among 135 proposals from 38 countries."},
  {"date": "Jun 20, 2026", "text": "Invited keynote speaker at RAIA Conference 2026 in University of São Paulo, on Interpretable Alignment of Attention Mechanisms with Moral Rationales for Hate Speech Detection."},
  {"date": "Apr 6, 2026", "text": "Our paper has been accepted at ACL 2026! We introduce SMRA (Supervised Moral Rationale Attention), the first framework to supervise neural attention with moral rationales."},
  {"date": "Mar 2, 2026", "text": "Proud to receive the PROPOR 2026 Best PhD Dissertation Award for outstanding doctoral research in Natural Language Processing for Portuguese and Galician. <a href=\"https://propor2026.ufba.br/\">Check it out!</a>"},
  {"date": "Feb 21, 2026", "text": "Excited to be member of the Digital Trust Council Trustworthy AI Standards Researchers, chosen from over 400 applicants worldwide! I look forward to contributing to research on effective and global trustworthy AI standards. <a href=\"https://www.linkedin.com/posts/digital-trust-council_is-trustworthy-ai-all-risk-no-reward-how-activity-7433179299647713281-8cBV?utm_source=share&amp;utm_medium=member_desktop&amp;rcm=ACoAABLyByMBicfgEGe5x_Dei2tnAjJaGiOydP0\">Check it out!</a>"},
  {"date": "Jan 13, 2026", "text": "Honored to be one of the winners of the International Trevisan Prize for Students “AI for Good” 2025 awarded by the Computer Science Department of Bocconi University and EDGE! This prestigious award honors the legacy of Prof. Luca Trevisan by celebrating rigorous computer science in service of social inclusion and real-world impact. <a href=\"https://cs.unibocconi.eu/news/trevisan-prize-students-ai-good-winners\">Check it out!</a>"},
  {"date": "Dec 4, 2025", "text": "Very proud to present two posters at the 2025 Synthesizer Open Showcase, hosted by the Applied Social Media Lab (ASML) at the Berkman Klein Center for Internet &amp; Society at Harvard University! <a href=\"https://www.linkedin.com/posts/bkcharvard_today-im-in-the-usa-sharing-my-latest-research-activity-7403849641949097984-3P49?utm_source=share&amp;utm_medium=member_desktop&amp;rcm=ACoAABLyByMBicfgEGe5x_Dei2tnAjJaGiOydP0\">Check it out!</a>"},
  {"date": "Nov 23, 2025", "text": "Very glad to be selected among the top 25% of candidates in the Brazil Conference Researchers Program 2026, promoted by MIT and Harvard, in recognition of dedication, excellence, and a strong commitment to developing innovative solutions to real-world challenges in Brazil. <a href=\"https://favargas.wordpress.com/wp-content/uploads/2026/02/brazil-conference-2026.pdf\">Check it out!</a>"},
  {"date": "Nov 8, 2025", "text": "Our paper has been accepted at AAAI 2026! We introduce SRA-Supervised Rational Attention, an extension of my Ph.D. that proposes a self-explaining framework aligning attention mechanisms with human rationales for hate speech detection."},
  {"date": "Sep 24, 2025", "text": "My Ph.D. thesis was nominated by Brazilian Computer Society for the Thesis and Dissertation Award (CTD) in Computational Social Science (Multimedia, Hypermedia, and the Web). <a href=\"https://sol.sbc.org.br/index.php/webmedia_estendido/article/view/38154\">Check it out!</a>"},
  {"date": "Sep 20, 2025", "text": "Excited to serve on the evaluation committee of the HACKATHON RAIA 2025! The event will provide a unique environment for the development of cutting-edge AI solutions to tackle misinformation with recognition through awards."},
  {"date": "Aug 20, 2025", "text": "Our paper has been accepted at EMNLP 2025! We introduce a multilingual benchmark dataset to evaluate how LLMs reason morally when handling hate speech, using multi-hop explanations."},
  {"date": "Aug 8, 2025", "text": "My Ph.D. thesis has been recognized as the best in the field of Artificial Intelligence in Brazil, receiving the prestigious Maria Carolina Monard Award! <a href=\"doc/ResultadoPremioMariaCarolinaMonard2025.pdf\">Check it out!</a>"},
  {"date": "Jul 1, 2025", "text": "Excited to supervise two students at the DeepXplain Summer School on Explainable and Trustworthy AI at the University of Oslo, where we are working on an extension of my PhD research: Supervised Rational Attention (SRA)."},
  {"date": "May 7, 2025", "text": "My Ph.D. thesis was nominated by Brazilian Computer Society for the Thesis and Dissertation Award (CTD) in the broader Computer Science area. <a href=\"https://sol.sbc.org.br/index.php/ctd/article/view/36355\">Check it out!</a>"},
  {"date": "Feb 28, 2025", "text": "Our paper \"Discourse-aware annotation guideline for low-resource languages\" has finally been published in the <b>Natural Language Processing Journal</b> (Cambridge University Press)! By explicitly modeling discourse-level phenomena, our approach not only enhances data quality but also helps to produce more interpretable machine learning models."},
  {"date": "Jan 15, 2025", "text": "Honored to be part of the Program Committee for the \"Towards a safer web for women: first international workshop on protecting women online\" at the web conference 2025\", hosted in Sydney, Australia."},
  {"date": "Dec 5, 2024", "text": "Our <b>IJCNN 2025 Special Session:</b> \"Explainable deep neural networks for responsible AI: post-hoc and self-explaining approaches (DeepXplain 2025)\" has been accepted! This session will bring innovative discussions on making Deep Neural Networks (DNNs) more transparent and responsible."},
  {"date": "Nov 29, 2024", "text": "Our paper has been accepted at COLING 2025! In this paper, we introduce the \"HateBRXplain, the first benchmark dataset for explainable hate speech detection in Portuguese\"."},
  {"date": "Nov 12, 2024", "text": "Our paper has been accepted at FEVER @ EMNLP 2024! We introduce the \"SELFAR - Sentence-Level Factual Reasoning for Explainable Fact-Checking!\""},
  {"date": "Sep 6, 2024", "text": "Our paper, \"Context-aware and expert data resources for Brazilian Portuguese hate speech detection\" has been published online in the <b>Natural Language Processing Journal</b> by Cambridge University Press!"},
  {"date": "Sep 5, 2024", "text": "Honored to be selected as an organizer for the Workshop on Online Abuse and Harms (WOAH @ ACL 2025) alongside Flor Miriam Plaza del Arco, Agostina Calabrese, Debora Nozza, Christine de Kock and Zeerak Talat."},
  {"date": "Jun 16, 2024", "text": "Our paper has been accepted at WOAH @ NAACL 2024! We introduced the \"HausaHate: The first benchmark dataset for Hate Speech Detection in Hausa!\""},
  {"date": "Apr 1, 2024", "text": "I am visiting the Computational Social Science - Morality and Language Lab at the University of Southern California (USC) in LA under the supervision of Professor Morteza Dehghani. I am excited about exchanging knowledge about disinformation, hate speech, and AI explainability, as well as discussing potential future collaborations!"},
  {"date": "Feb 16, 2024", "text": "Honored to be a Keynote Speaker at the TechCLAVE 2024 International Conference, organized by the PG Department of Journalism and Communication at DG Vaishnav College in Chennai, India. I will be sharing insights on fine-grained factuality and media bias prediction. I'm looking forward to engaging with global experts on the role of technology in shaping journalism and digital media."},
  {"date": "Dec 4, 2023", "text": "Honored to receive the prestigious <b>Google Latin America Research Award (LARA) PhD Fellowship!</b> This recognition highlights my contributions to the field and supports my ongoing research on responsible AI and social impact."},
  {"date": "Nov 16, 2023", "text": "Invited to speaker at the Conference on Harmful Online Communication at GESIS – Leibniz Institute for the Social Sciences in Cologne, Germany. My talk provided insights into the rigorous computational methods and benchmark datasets we developed in Brazil to combat disinformation and hate speech on social media platforms."},
  {"date": "Sep 8, 2023", "text": "Three of our papers have been accepted at RANLP 2023! We presented three full papers covering fact-checking, hate speech detection, media bias, and social stereotype bias mitigation."},
  {"date": "Sep 4, 2022", "text": "Invited to be a Dataset Co-Chair for ICWSM'23, alongside Kokil Jaidka, Michael Sirivianos, and Siqi Wu!"},
  {"date": "Jun 20, 2022", "text": "Two of our papers have been accepted at LREC 2022! We introduced the \"HateBR, the first benchmark dataset for hate speech detection in Brazilian Portuguese\" and \"A Survey on Rhetorical Structure Theory for Online Deception Detection\"."},
  {"date": "Nov 3, 2021", "text": "Very excited to have been invited to serve as Accessibility Chair for ICWSM 2022!"},
  {"date": "Sep 1, 2021", "text": "Our paper has been accepted at RANLP 2021! The \"Contextual-Lexicon Approach for Abusive Language Detection\" introduces a contextualized Bag-of-Words (BoW) model that leverages an interpretable input representation with feature saliency to improve both interpretability and fairness in hate speech detection."},
  {"date": "Jun 8, 2021", "text": "Proud to have contributed to the first Diversity &amp; Inclusion (D&amp;I) initiatives for ICWSM! The report outlines concrete actions and lessons learned to help foster a more inclusive and welcoming conference. <a href=\"https://workshop-proceedings.icwsm.org/abstract.php?id=2021_00\">Check it out!</a>"},
  {"date": "Apr 17, 2020", "text": "Participated in the \"Antisemitism on Social Media Datathon and Hackathon\", an international project led by Professors Gunther Jikeli and Damir Cavar from NLP research group at Indiana University, USA. <a href=\"https://isca.indiana.edu/news-events/archive/Antisemitism-on-Social-Media-Workshops-in-May-2020.html\">Check it out!</a>"}
];

const COLLABORATORS = [
  { name: "Google Research",                     country: "United States",         url: "https://aclanthology.org/2026.findings-acl.1704.pdf"},
  { name: "University of Chile",                 country: "Chile",                 url: "https://arxiv.org/pdf/2607.15992" },
  { name: "University of São Paulo",             country: "Brazil",                url: "https://pdf.sciencedirectassets.com/271505/1-s2.0-S0950705126X20238/1-s2.0-S0950705126019623/main.pdf?X-Amz-Security-Token=IQoJb3JpZ2luX2VjEB8aCXVzLWVhc3QtMSJIMEYCIQDL8%2BVE%2FigDEiKlEzv4yh4HDkkp63RwcpGOaURtPiXx%2BAIhAP3hgNpshjMd2gWNzB5pYdo3f4QCwLkGM%2BZuQZ7SictmKssFCOj%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEQBRoMMDU5MDAzNTQ2ODY1Igx%2F4ow2Lb3gtMf4pxoqnwV68gufV4DQS%2Bo174LaTCCWhnUbA8lsqM2NlZzaKNhrqy6%2B5PIs%2BZT3JSfnGQLn0oQEs2u8bcOEYO1ZKs84FW9yUn05jWxCir%2F39sKvxbovOljCeKqU5aeo6eAp7bYA%2BMdDgp5GZVSqHTTk6DlyBlhCVhVow%2FvckspUFZwl1shy3p4ps9ooLerAR7gzYnKL9YfWWuTtQietKiwvANAEVwROQevSZVXkUB6iALJXdD2dnbgbbp6aO1OAMaDsquN90ynPCZs%2FqTY%2BuJrFezUieJoCIh5Rq%2B7Vo0YfUSvl34nbzITkDcIg8MrmCzwQr7wYQdxptCcWuBgnZKFkf0SKYLi%2F3DTtKKLGKcQHUKj4l7ICSVfjVdIwUFOBnB%2FvEAni0scZ2cumsp2MlFixRx9mlVX%2FY4mz%2BNok0hfFVJ13%2Fkhsoze0gwA3uVitXaWCYWLu8aVPloD%2Brz4Xbu5vWmyitgZ0OpBIzg7eMeUFHXyVc1hzvr35n29nXYjrsu7C29Tx6OUXbh5t7EFnoLiUvr3TbBkcojyNOBaLMV26Z5h%2Fs0UK6hFy6%2FEOEPsHXrd%2BMjqJrnhdpENVhXPKIZYkUS040gMoQ5dIzFEO52%2Fs1Mrh9vzguLG9Wr8gTByHNIcOzhfSZiWhZx7sfqXbmyQ0LONfAVxQ4oyjkik4xoSt4WAYS%2Fl1A4F6e558ywiBoQyz1FHs5X5Lk4MIKpWL0M7l%2FOTK9oNrMextDF7BUGrmiQjQlpCBsVen4qA3laoNEab8jKE5fb%2BhZcclE6AnOzcIgz4SrGzsPMsSBvAEtbtDtxI0YdSS9fAFoCZ5RlIMz8CEa61%2FXFiMzJZ037%2BAEa5xRxC0mRfxr9u3yw0aWqN1GwUqTrQDRWUpeso5AgRBwHAjeuSeBDDcpprZBjqhAaWx0aEoycoCgzpVLtmi47lRmkVGwVHh05s%2BDkrBHTdeb6wOkpl759IExZJcTjecmxYpam3ikbY8BoyNbco%2BmEE%2BGQPXyGGDVfGTxiKV1ssQx181dd6g%2BnyXVcNGoutfQgF0YV0hVeWQGI1HG4T0%2FSRl0gI%2Bmd2rEBre3RGQy14TXE6Sf1SNOKZ5e%2Bz50fWiutaxN804maHalnjCCNFJnXQH&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Date=20261219T151631Z&X-Amz-SignedHeaders=host&X-Amz-Expires=300&X-Amz-Credential=ASIAQ3PHCVTYQ723VZ2C%2F20261219%2Fus-east-1%2Fs3%2Faws4_request&X-Amz-Signature=aee9c45fc5f359cf5185c3fec1310f8206ff1df48f350bda6a32c12395af9147&hash=c1813c56629c205fe040d6bf826a034093096082e02fb9f2797c1dd539f148e8&host=68042c943591013ac2b2430a89b270f6af2c76d8dfd086a07176afe7c76c2c61&pii=S0950705126019623&tid=spdf-d8a1056d-6ddf-4866-b2ca-69cf9c99cf51&sid=0118d4a813c210414c98b8d16f7ef11cda87gxrqa&type=client&tsoh=d3d3LnNjaWVuY2VkaXJlY3QuY29t&rh=d3d3LnNjaWVuY2VkaXJlY3QuY29t&ua=0209035403525a0650&rr=a6c75e70990de79f&cc=cl" },
  { name: "Federal University of Minas Gerais",  country: "Brazil",                url: "https://aclanthology.org/2025.coling-main.446.pdf" },
  { name: "Fluminense Federal University",       country: "Brazil",                url: ""},
  { name: "University of Southern California",   country: "United States",         url: "https://aclanthology.org/2026.findings-acl.1704.pdf"},
  { name: "Portland State University",           country: "United States",         url: "https://aclanthology.org/2024.fever-1.23.pdf"},
  { name: "Virginia Tech",                       country: "United States",         url: "https://aclanthology.org/2024.fever-1.23.pdf"},
  { name: "University of Oslo",                  country: "Norway",                url: "https://ojs.aaai.org/index.php/AAAI/article/view/41069"},
  { name: "University of Melbourne",             country: "Australia",             url: "https://aclanthology.org/2025.findings-emnlp.851.pdf"},
  { name: "Macquarie University",                 country: "Australia",            url: "https://aclanthology.org/2024.case-1.31.pdf"},
  { name: "Imperial College London",             country: "United Kingdom",        url:  "https://aclanthology.org/2024.woah-1.5.pdf"},
  { name: "Bayero University",                   country: "Nigeria",               url:  "https://aclanthology.org/2024.woah-1.5.pdf"},
  { name: "University of Pretoria",              country: "South Africa",          url:  "https://aclanthology.org/2024.woah-1.5.pdf"},
  { name: "Bocconi University",                  country: "Italy",                 url:  "https://aclanthology.org/volumes/2025.woah-1/"},
  { name: "University of Edinburgh",             country: "United Kingdom",        url:  "https://aclanthology.org/volumes/2025.woah-1/"},
  { name: "University of Tübingen",              country: "Germany",               url:  "https://aclanthology.org/2024.case-1.31.pdf"},
  { name: "Technical University of Munich",      country: "Germany",               url:  "https://aclanthology.org/2026.findings-acl.1704/"},
  { name: "Saarland University",                 country: "Germany",               url:  "https://aclanthology.org/2024.fever-1.23.pdf},
  { name: "Leiden University",                   country: "Netherlands",           url:  "https://aclanthology.org/2025.findings-emnlp.851.pdf"},
  { name: "University of Barcelona",             country: "Spain",                 url:  "https://www.cambridge.org/core/journals/natural-language-processing/article/discourse-annotation-guideline-for-lowresource-languages/58202E4FF560D594CACB0169A0EE5E03"},
  { name: "National University of Singapore",    country: "Singapore",             url:  "https://aclanthology.org/2023.ranlp-1.127.pdf"},
  { name: "National Autonomous University of Mexico",    country: "Mexico",        url:  "http://journal.sepln.org/sepln/ojs/ojs/index.php/pln/article/viewFile/6921/4257"},
  { name: "National Institute of Japanese Literature",    country: "Japan",        url:  "https://aclanthology.org/2022.case-1.31v2.pdf"},
  { name: "Delhi Technological University",      country: "India",        url: "https://aclanthology.org/2024.case-1.31.pdf"},
  { name: "Koc University",                     country: "Turkey",        url: "https://aclanthology.org/2022.case-1.31v2.pdf"},
];


/* ===== MAP =====
   MAP_COUNTRIES: every country with a dot on the map.
   (Countries of the institutions in COLLABORATORS are added automatically.)
   To add a country: put its name in MAP_COUNTRIES and its position in COUNTRY_COORDS. */
const MAP_COUNTRIES = [
  "Brazil", "United States", "Chile", "United Kingdom", "Norway", "Japan",
  "Germany", "Australia", "Mexico", "Netherlands", "Spain", "South Africa",
  "Burkina Faso", "Nigeria", "Singapore", "Turkey", "Switzerland", "Bulgaria"
];

/* Position of each country's dot: [latitude, longitude] */
const COUNTRY_COORDS = {
  "Brazil":         [-23.5,  -46.6],
  "United States":  [ 34.0, -118.2],
  "Chile":          [-33.4,  -70.7],
  "Mexico":         [ 19.4,  -99.1],
  "United Kingdom": [ 52.5,   -1.5],
  "Norway":         [ 60.5,    9.0],
  "Netherlands":    [ 52.4,    4.9],
  "Germany":        [ 51.0,   10.5],
  "Italy":          [ 42.5,   12.5],
  "Spain":          [ 40.4,   -3.7],
  "Turkey":         [ 39.5,   32.0],
  "Nigeria":        [  9.1,    7.5],
  "South Africa":   [-26.2,   28.0],
  "Singapore":      [  1.35, 103.8],
  "Japan":          [ 35.7,  139.7],
  "Australia":      [-33.9,  151.2],
  "India":          [ 28.6,   77.2]
};

function collabCountries() {
  const set = new Set(MAP_COUNTRIES);
  COLLABORATORS.forEach(c => { if (c.country) set.add(c.country); });
  return [...set];
}

function renderMap(targetId) {
  const el = document.getElementById(targetId);
  if (!el) return;
  const inst = {};
  COLLABORATORS.forEach(c => { if (c.country) (inst[c.country] = inst[c.country] || []).push(c.name); });
  const dots = collabCountries().filter(k => COUNTRY_COORDS[k]).map(k => {
    const [lat, lon] = COUNTRY_COORDS[k];
    const x = lon + 180, y = 83 - lat;
    return `<g class="fv-pin" data-country="${k}" data-x="${x}" data-y="${y}" tabindex="0">
      <circle class="fv-hit" cx="${x}" cy="${y}" r="2.6"/>
      <circle class="fv-pulse" cx="${x}" cy="${y}" r="1.7"/>
      <circle class="fv-core" cx="${x}" cy="${y}" r="1.7"/></g>`;
  }).join("");
  el.innerHTML = `<svg viewBox="0 0 360 140" role="img" aria-label="Map of collaborating countries">
    <image href="img/world-dots.svg" x="0" y="0" width="360" height="140"/>${dots}</svg>
    <div class="fv-tip" role="tooltip"></div>`;

  const tip = el.querySelector(".fv-tip");
  let pinned = null;
  const show = g => {
    const k = g.dataset.country, x = +g.dataset.x, y = +g.dataset.y;
    const list = inst[k] ? inst[k].map(n => `<div>${n}</div>`).join("") : "";
    tip.innerHTML = `<span class="fv-tip-country">${k}</span>${list}`;
    tip.style.left = (x / 360 * 100) + "%";
    tip.style.top  = (y / 140 * 100) + "%";
    tip.classList.toggle("fv-left",  x > 300);
    tip.classList.toggle("fv-right", x < 60);
    tip.classList.toggle("fv-below", y < 30);
    tip.classList.add("show");
    el.querySelectorAll(".fv-pin.active").forEach(p => p.classList.remove("active"));
    g.classList.add("active");
  };
  const hide = () => { tip.classList.remove("show"); el.querySelectorAll(".fv-pin.active").forEach(p => p.classList.remove("active")); };

  el.querySelectorAll(".fv-pin").forEach(g => {
    g.addEventListener("mouseenter", () => show(g));
    g.addEventListener("mouseleave", () => { if (pinned !== g) { pinned ? show(pinned) : hide(); } });
    g.addEventListener("focus", () => show(g));
    g.addEventListener("blur", () => { if (!pinned) hide(); });
    g.addEventListener("click", e => { e.stopPropagation(); if (pinned === g) { pinned = null; hide(); } else { pinned = g; show(g); } });
  });
  document.addEventListener("click", () => { pinned = null; hide(); });
}

function renderNews(targetId, limit) {
  const el = document.getElementById(targetId);
  if (!el) return;
  const items = limit ? NEWS.slice(0, limit) : NEWS;
  el.innerHTML = items.map(n =>
    `<li><span class="fv-news-date">${n.date}</span><span class="fv-news-text">${n.text}</span></li>`
  ).join("");
}

function renderCollaborators(targetId) {
  const el = document.getElementById(targetId);
  if (!el) return;
  el.innerHTML = COLLABORATORS.map(c =>
    `<a href="${c.url}" target="_blank" rel="noopener noreferrer"${c.country ? ` title="${c.country}"` : ""}>${c.name}</a>`
  ).join('<span class="fv-dot">·</span>');

  const note = document.getElementById(targetId + "-count");
  if (note) {
    const countries = new Set(COLLABORATORS.map(c => c.country).filter(Boolean)).size;
    note.textContent = `${COLLABORATORS.length} institutions · ${countries} countries`;
  }
}

/* Styles for the map tooltip (injected here so index.html needs no change) */
(function () {
  const css = `
  .fv-collab-map { position: relative; }
  .fv-hit { fill: transparent; }
  .fv-pin { cursor: pointer; outline: none; }
  .fv-pin.active .fv-core { fill: #0056b3; }
  .fv-tip { position: absolute; z-index: 5; pointer-events: none;
    transform: translate(-50%, calc(-100% - 12px));
    background: #fff; border: 1px solid #e6e6e6; border-radius: 6px;
    box-shadow: 0 6px 18px rgba(0,0,0,0.08);
    padding: 8px 12px; font-size: 0.74rem; line-height: 1.5; color: #444;
    text-align: left; white-space: nowrap;
    opacity: 0; transition: opacity .15s ease; }
  .fv-tip.show { opacity: 1; }
  .fv-tip.fv-left  { transform: translate(calc(-100% + 16px), calc(-100% - 12px)); }
  .fv-tip.fv-right { transform: translate(-16px, calc(-100% - 12px)); }
  .fv-tip.fv-below { margin-top: 0; transform: translate(-50%, 12px); }
  .fv-tip.fv-below.fv-left  { transform: translate(calc(-100% + 16px), 12px); }
  .fv-tip.fv-below.fv-right { transform: translate(-16px, 12px); }
  .fv-tip-country { display: block; font-size: 0.64rem; letter-spacing: .14em; text-transform: uppercase; color: #9a9a9a; font-weight: 600; }
  .fv-tip-country:only-child { font-size: 0.74rem; letter-spacing: .06em; color: #444; }
  ul.fv-news li { grid-template-columns: 110px 1fr; }
  @media (max-width: 600px) { ul.fv-news li { grid-template-columns: 1fr; } }`;
  const st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
})();

document.addEventListener("DOMContentLoaded", () => {
  renderNews("latest-news", 6);
  renderCollaborators("collab-list");
  renderMap("collab-map");
});
