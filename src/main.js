import './style.css';

const stories = [
  {
    category: '社會',
    title: '城市裡的微光：一群人如何讓老街重新有了呼吸',
    excerpt: '從一間閒置老屋開始，青年團隊用三年時間，串起在地商家與居民的日常。',
    time: '18 分鐘前',
    art: 'street',
  },
  {
    category: '科技',
    title: 'AI 走進日常之後，我們正在重新學習如何提問',
    excerpt: '工具快速改變，真正稀缺的能力不只是找到答案，而是看見問題。',
    time: '42 分鐘前',
    art: 'tech',
  },
  {
    category: '環境',
    title: '從一杯咖啡開始，理解島嶼的氣候變化',
    excerpt: '產地、風味與收成，正在替我們記錄一段關於氣候的真實故事。',
    time: '1 小時前',
    art: 'mountain',
  },
];

const briefs = [
  ['國際', '全球城市高峰會登場，永續交通成為焦點'],
  ['文化', '老戲院修復完成，週末重新點亮城市夜晚'],
  ['生活', '本週氣溫回升，早晚溫差仍需留意'],
  ['財經', '新創團隊聚焦循環經濟，讓廢料成為新材料'],
];

document.querySelector('#app').innerHTML = `
  <header class="topbar">
    <a class="brand" href="#" aria-label="Kiwan 首頁">
      <span class="brand-mark"><i></i><i></i><i></i></span>
      <span>kiwan</span>
    </a>
    <nav aria-label="主要選單">
      <a class="active" href="#latest">即時</a><a href="#focus">焦點</a><a href="#life">生活</a><a href="#world">國際</a><a href="#culture">文化</a>
    </nav>
    <div class="header-actions">
      <button class="icon-button search-button" aria-label="搜尋"><span></span></button>
      <button class="menu-button" aria-label="開啟選單"><i></i><i></i></button>
    </div>
  </header>

  <main>
    <section class="ticker" aria-label="即時新聞">
      <span>LIVE</span><strong>快訊</strong>
      <p>城市韌性論壇今日登場，多國專家齊聚分享新解方</p>
      <time>10:32</time>
    </section>

    <section class="hero" id="latest">
      <div class="hero-copy">
        <p class="eyebrow">TODAY'S STORY · 今日焦點</p>
        <h1>一座城市，<br><em>正在長出新的想像</em></h1>
        <p class="lead">當改變從街角發生，我們走進城市的縫隙，記錄那些讓生活變得更好的真實行動。</p>
        <a class="read-more" href="#focus">閱讀完整報導 <span>↗</span></a>
      </div>
      <div class="hero-visual" role="img" aria-label="陽光灑落的現代城市建築插畫">
        <div class="sun"></div><div class="tower tower-a"></div><div class="tower tower-b"></div><div class="tower tower-c"></div>
        <div class="hero-caption"><b>01</b><span>改變的現場<br><small>TAIPEI, TAIWAN</small></span></div>
      </div>
    </section>

    <section class="stories" id="focus">
      <div class="section-heading">
        <div><p class="eyebrow">EDITOR'S PICK</p><h2>編輯精選</h2></div>
        <a href="#all">看全部報導 <span>→</span></a>
      </div>
      <div class="story-grid">
        ${stories.map((story, index) => `
          <article class="story-card">
            <div class="story-art ${story.art}"><span>0${index + 2}</span></div>
            <div class="story-meta"><b>${story.category}</b><time>${story.time}</time></div>
            <h3>${story.title}</h3><p>${story.excerpt}</p>
            <a href="#article-${index + 1}" aria-label="閱讀：${story.title}">閱讀更多 <span>↗</span></a>
          </article>`).join('')}
      </div>
    </section>

    <section class="briefs" id="all">
      <div class="brief-intro"><p class="eyebrow">NEWS, SIMPLY</p><h2>今天，<br>你還需要知道</h2><p>把複雜的世界，整理成值得關心的幾件事。</p></div>
      <div class="brief-list">
        ${briefs.map((item, index) => `<a href="#brief-${index + 1}"><span>0${index + 1}</span><b>${item[0]}</b><p>${item[1]}</p><i>↗</i></a>`).join('')}
      </div>
    </section>
  </main>

  <footer><div class="brand footer-brand"><span class="brand-mark"><i></i><i></i><i></i></span><span>kiwan</span></div><p>看見正在發生的事。</p><small>© 2026 KIWAN MEDIA. ALL RIGHTS RESERVED.</small></footer>
`;

const menu = document.querySelector('.menu-button');
const nav = document.querySelector('nav');
menu.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menu.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
});

document.querySelectorAll('nav a').forEach((link) => link.addEventListener('click', () => {
  document.querySelectorAll('nav a').forEach((item) => item.classList.remove('active'));
  link.classList.add('active');
  nav.classList.remove('open');
}));
