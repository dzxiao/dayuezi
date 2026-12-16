'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { CATEGORIES, POSTS, PROFILE } from './lib/blog.mjs';
import { heroProgress, loadingProgress, LOADER_DURATION } from './lib/motion.mjs';

const COLORS = ['#2520ff', '#ff2400', '#06ca50', '#dcff00', '#ef5bcc', '#65caf1'];
const DOTS = [[30,30,0],[80,150,0],[180,30,1],[215,150,1],[280,30,2],[305,150,2],[405,30,3],[455,110,3],[530,30,4],[560,90,4],[530,150,4],[705,30,5],[655,150,5],[800,30,5]];
const NAV = [
  ['intro', '开场', 'Intro'],
  ['topics', '栏目', 'Topics'],
  ['notes', '手记', 'Notes'],
  ['about', '关于', 'About'],
];
const TOPICS = ['全部', ...CATEGORIES.map(category => category.label)];
const MOTTO = '翻过众山，掠过海洋';
const STEPS = ['观察', '动手', '试错', '整理', '写下来', '再出发'];

function Wordmark({ footer = false }) {
  return <svg className={`wordmark ${footer ? 'wordmark--footer' : ''}`} viewBox="0 0 830 180" role="img" aria-label="DAYUEZI">
    <g className="wordmark-ink" fill="currentColor">
      {/* 七个字母沿用圆角字形，彩色圆点保持独立动画。 */}
      <path fillRule="evenodd" d="M30 0h25c32 0 55 28 55 60v60c0 32-23 60-55 60H30a30 30 0 0 1-30-30V30A30 30 0 0 1 30 0Zm20 52v76h5c9 0 13-8 13-17V69c0-9-4-17-13-17Z"/>
      <path fillRule="evenodd" transform="translate(125)" d="M0 150 17 38C21 14 34 0 55 0s34 14 38 38l17 112a30 30 0 0 1-59 10l-3-19H38l-3 19a18 18 0 0 1-35-10Zm44-47h18l-9-43Z"/>
      <path transform="translate(250)" d="M3 42a30 30 0 1 1 55-24l4 12 4-12a24 24 0 0 1 45 17L85 102v48a30 30 0 0 1-60 0v-48Z"/>
      <path transform="translate(375)" d="M30 0a30 30 0 0 1 30 30v89c0 7 4 11 9 11s9-4 9-11V16a16 16 0 0 1 32 0v104c0 37-23 60-55 60S0 157 0 120V30A30 30 0 0 1 30 0Z"/>
      <path transform="translate(500)" d="M29 0h51a30 30 0 0 1 0 60H52v10h27a20 20 0 0 1 0 40H52v10h28a30 30 0 0 1 0 60H29a29 29 0 0 1-29-29V29A29 29 0 0 1 29 0Z"/>
      <path transform="translate(625)" d="M29 0h51a30 30 0 0 1 25 47l-48 73h23a30 30 0 0 1 0 60H30a30 30 0 0 1-25-47l48-73H29a30 30 0 0 1 0-60Z"/>
      <rect x="770" width="60" height="180" rx="30"/>
    </g>
    {DOTS.map(([x,y,c],i)=><g className="logo-dot-drift" key={i} style={{'--i':i,'--drift-x':`${(i%3-1)*12}px`,'--drift-y':`${-18-(i%4)*13}px`}}><circle className="logo-dot" cx={x} cy={y} r="30" fill={COLORS[c]} style={{'--i':i}}/></g>)}
  </svg>;
}
function Arrow() { return <span className="arrow" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="m10 7 5 5-5 5"/></svg></span>; }
function More({ href, onClick, children = '了解更多' }) { return <a className="more" href={href} onClick={onClick}><Arrow/><span>{children}</span></a>; }

export default function Home() {
  const [loaded,setLoaded] = useState(false);
  const [leaving,setLeaving] = useState(false);
  const [menuOpen,setMenuOpen] = useState(false);
  const [filter,setFilter] = useState('全部');
  const [category, setCategory] = useState(1);
  const [preview, setPreview] = useState(null);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [paused, setPaused] = useState(false);
  const percent = useRef(null);
  const ball = useRef(null);
  const loader = useRef(null);
  const hero = useRef(null);
  const intro = useRef(null);
  const menuButton = useRef(null);
  const dialog = useRef(null);
  const shownCategory = CATEGORIES[category];
  const beltPaused = hovered || focused || paused;
  const visiblePosts = POSTS.filter(post => filter === '全部' || post.topic === filter);

  // 进度、弹跳和退场共用时间轴，卸载时清理动画与定时器。
  useEffect(()=>{
    let frame, timer, start;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const tick = now => {
      start ??= now;
      const elapsed = now-start;
      const p = loadingProgress(elapsed);
      if(percent.current) percent.current.textContent = p;
      if(ball.current) {
        const phase = (elapsed%440)/440;
        ball.current.style.transform = `translateY(${-Math.sin(phase*Math.PI)*120*(1-p/100)}px) scale(${1+Math.cos(phase*Math.PI*2)*.1},${1-Math.cos(phase*Math.PI*2)*.1})`;
        ball.current.style.background = COLORS[Math.floor(elapsed/290)%COLORS.length];
      }
      if(loader.current) loader.current.style.setProperty('--wipe',`${Math.max(0,(p-94)/6)*150}%`);
      if(elapsed < (reduce ? 0 : LOADER_DURATION)) frame=requestAnimationFrame(tick);
      else {setLeaving(true); timer=setTimeout(()=>setLoaded(true),reduce ? 0 : 480);}
    };
    frame=requestAnimationFrame(tick);
    return ()=>{cancelAnimationFrame(frame);clearTimeout(timer);};
  },[]);

  // 滚动只更新可见模块的 CSS 变量，避免逐帧触发 React 渲染。
  useEffect(()=>{
    if(!loaded) return;
    const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target);}}),{threshold:.12});
    document.querySelectorAll('[data-reveal]').forEach(el=>observer.observe(el));
    const shiftLayers = document.querySelectorAll('[data-scroll-shift]');
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    let frame=0;
    const update=()=>{
      frame=0;
      const progress=heroProgress(window.scrollY,innerHeight);
      const heroBottom = hero.current?.getBoundingClientRect().bottom ?? innerHeight;
      // 首屏底边进入视口顶部区域时开始变色，在首屏完全退场前结束。
      const fadeStart = innerHeight * 0.32;
      const fadeEnd = innerHeight * 0.12;
      const themeProgress = Math.max(0, Math.min(1, (fadeStart - heroBottom) / (fadeStart - fadeEnd)));
      const easedProgress = themeProgress ** 2 * (3 - 2 * themeProgress);
      intro.current?.style.setProperty('--theme-dark', `${easedProgress * 100}%`);
      hero.current?.style.setProperty('--scroll',progress);
      hero.current?.style.setProperty('--lift',`${-progress*130}px`);
      if (reduce.matches) return;
      shiftLayers.forEach(el=>{
        const rect=el.getBoundingClientRect();
        if(rect.bottom>0 && rect.top<innerHeight) el.style.setProperty('--shift',`${(innerHeight/2-rect.top)*Number(el.dataset.scrollShift)}px`);
      });
    };
    const onScroll=()=>{if(!frame)frame=requestAnimationFrame(update);};
    update();window.addEventListener('scroll',onScroll,{passive:true});window.addEventListener('resize',onScroll);
    return ()=>{observer.disconnect();cancelAnimationFrame(frame);window.removeEventListener('scroll',onScroll);window.removeEventListener('resize',onScroll);};
  },[loaded]);

  useEffect(() => {
    if (!loaded || beltPaused || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = setInterval(() => setCategory(i => (i + 1) % CATEGORIES.length), 2400);
    return () => clearInterval(timer);
  }, [loaded, beltPaused]);

  useEffect(() => {
    if (loaded && !preview) return;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = overflow; };
  }, [loaded, preview]);

  useEffect(() => {
    if (preview && !dialog.current?.open) dialog.current?.showModal();
    else if (!preview && dialog.current?.open) dialog.current.close();
  }, [preview]);

  function openPreview(event, post) {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (typeof dialog.current?.showModal !== 'function') return;
    event.preventDefault();
    setPreview(post);
  }

  useEffect(()=>{
    if(!menuOpen)return;
    const close=e=>{if(e.key==='Escape'){setMenuOpen(false);menuButton.current?.focus();}else if(e.type==='pointerdown'&&!e.target.closest('.navigation')&&!e.target.closest('.menu-toggle'))setMenuOpen(false);};
    document.addEventListener('keydown',close);document.addEventListener('pointerdown',close);
    return()=>{document.removeEventListener('keydown',close);document.removeEventListener('pointerdown',close);};
  },[menuOpen]);

  return <div className={loaded?'app app--ready':'app'}>
    {!loaded&&<div className={`loader ${leaving?'loader--leaving':''}`} ref={loader} aria-label="正在加载"><div className="loader-wipe"/><div className="loader-center"><span className="loader-ball" ref={ball}/><span className="loader-percent"><span ref={percent}>0</span><small>%</small></span></div></div>}
    <header className="header"><a href="#home" className="header-logo" aria-label="DAYUEZI 首页" onClick={()=>setMenuOpen(false)}>DAYUEZI</a><button ref={menuButton} className={`menu-toggle ${menuOpen?'is-open':''}`} aria-expanded={menuOpen} aria-controls="navigation" aria-label={menuOpen?'关闭菜单':'打开菜单'} onClick={()=>setMenuOpen(!menuOpen)}><span/><span/><span/></button></header>
    <nav id="navigation" className={`navigation ${menuOpen?'navigation--open':''}`} inert={!menuOpen} aria-label="主导航"><div className="menu-caption">DAYUEZI / BLOG</div>{NAV.map(([id,label,sub],i)=><a key={id} href={`#${id}`} style={{'--i':i}} onClick={()=>setMenuOpen(false)}><span>{label}</span><small>{sub}</small><span className="nav-arrow">↗</span></a>)}<a className="menu-bottom" href="#home" onClick={() => setMenuOpen(false)}>回到顶部 <span>↑</span></a></nav>
    <main>
      <div className="intro" ref={intro}>
        <section className="hero" id="home" ref={hero}>
          <div className="hero-content"><div className="hero-heading"><h1>留下世界的兜转过程。</h1><p>/夏洛特·勃朗特《简·爱》<br/>谁说现在是冬天呢？当你在我身旁时，我感受到百花齐放，鸟唱蝉鸣。</p></div><div className="hero-wordmark"><Wordmark/></div></div>
          <a className="scroll-hint" href="#intro">向下滚动<span>↓</span></a>
        </section>
        <section className="company" id="intro" aria-labelledby="intro-title">
          <div className="company-content">
            <p className="eyebrow">（存世）</p>
            <h2 id="intro-title">{MOTTO}<br/>我爱我缓慢向上的勇气</h2>
            <div className="mission-copy">
              <p>世界上就是有人讨厌香菜，不喜欢苹果。对他们而言，优秀的香菜和差劲的香菜，甜美的苹果和烂掉的苹果，都是一样的，有人不喜欢你也很正常，因为喜欢和“你多好”本来就没有关系。你要去认识喜欢你的朋友，去爱不会让你流泪的人，去自己想去的远方，去完成心底的梦想。每个人的生命都是一条通向自我的路，是在路上的尝试，是狭路上获得的启示。没有一个人能成为完全的自己，但每个人都力争成为自己。都尽其所能，成为昏庸的人或明智的人。</p>
              <p>人生从来不止一条路，选择的未必就是更好，放弃的未必会更糟，没有人规定非得在一件事上死磕。人生永远有百种可能，而我们也不必困于原地，明智的放弃胜过盲目的执着。</p>
              <p>人生海海，希望你我依旧敢和生活顶撞，敢在逆境里撒野，敢于直面生活，永远乐意为新一轮月亮的升起欢呼。希望你我都能继续兴致盎然的和世界交手，一直走在开满鲜花的路上。</p>
              <p>— 摘自《人民日报》</p>
            </div>
            <More href="#topics">浏览栏目</More>
          </div>
        </section>
      </div>
      <section className="experiences dark" id="topics" aria-labelledby="topics-title" onFocusCapture={event => setFocused(event.target.matches(':focus-visible'))} onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false); }}>
        <div className="experience-panel" data-reveal>
          <div className="experience-heading">
            <h2 id="topics-title">把日常写下来。</h2>
            <p>从一次动手、一本书，或一个小问题开始。<br/>点选照片卡片，或从下方打开对应栏目。</p>
          </div>
          <div className="category" onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}>
            <span>手记栏目</span>
            <div>
              <span aria-hidden="true">（</span>
              <strong key={shownCategory.label}><a href="#notes" onClick={() => setFilter(shownCategory.label)}>{shownCategory.label}</a></strong>
              <span aria-hidden="true">）</span>
            </div>
            <button className="category-pause" type="button" aria-pressed={paused} onClick={() => setPaused(value => !value)}>暂停轮播</button>
          </div>
        </div>
        <div className={beltPaused ? 'course-belt course-belt--paused' : 'course-belt'} onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}>
          <div className="course-shift" data-scroll-shift="-0.15">
            <div className="course-track">
              {[...CATEGORIES, ...CATEGORIES, ...CATEGORIES].map((item, i) => {
                const index = i % CATEGORIES.length;
                return <button type="button" className={`course-card course-card--${index}`} key={i} onClick={() => { setCategory(index); setPaused(true); }} tabIndex={i >= CATEGORIES.length ? -1 : 0} aria-label={`选择${item.label}栏目`} aria-pressed={index === category}>
                  <img src={`/images/${item.image}.webp`} alt="" width="620" height="350" loading="lazy"/>
                  <span><i style={{ background: COLORS[item.color] }}/>{item.name}</span>
                </button>;
              })}
            </div>
          </div>
        </div>
      </section>
      <section className="brand dark" aria-labelledby="practice-title">
        <div className="container">
          <p className="eyebrow" data-reveal>（写作和实践）</p>
          <h2 id="practice-title" data-reveal>把一个想法做出来，<br className="desktop"/>把为什么这么做写下来。</h2>
          <p className="brand-copy" data-reveal>值得记录的有时是结果，有时是中途改主意的那一刻。<br/>这里会留着那些能回头重看的过程。</p>
          <div data-reveal><More href="#notes" onClick={() => setFilter('全部')}>查看手记</More></div>
        </div>
        <div className="statement"><div data-scroll-shift="-0.35">{MOTTO}<span aria-hidden="true">{MOTTO}</span></div></div>
        <div className="process">{STEPS.map((step, i) => <div className="process-circle" key={step} style={{'--i':i}}><span>0{i+1}<strong>{step}</strong></span><svg viewBox="0 0 400 400" aria-hidden="true"><circle cx="200" cy="200" r="198"/></svg></div>)}</div>
      </section>
      <section className="news light" id="notes" aria-labelledby="notes-title">
        <div className="container news-grid">
          <aside>
            <h2 className="eyebrow" id="notes-title" data-reveal>（手记）</h2>
            <div className="filters" role="group" aria-label="手记分类">
              {TOPICS.map(topic => <button type="button" key={topic} onClick={() => setFilter(topic)} aria-pressed={filter === topic} className={filter === topic ? 'active' : ''}>{topic}.</button>)}
            </div>
            <More href="#about">关于本站</More>
          </aside>
          <ul className="news-list" key={filter}>
            {visiblePosts.map(post => <li key={post.slug}>
              <Link className="news-row" href={'/notes/' + post.slug} onClick={event => openPreview(event, post)}>
                <span aria-hidden="true">NO. {post.number}</span><span className="news-tag">{post.topic}</span><span>{post.title}</span><span className="news-arrow" aria-hidden="true">↗</span>
              </Link>
            </li>)}
            {visiblePosts.length === 0 && <li className="news-empty">这个栏目还没有文章。</li>}
          </ul>
        </div>
      </section>
      <section className="careers light" id="about" aria-labelledby="about-title">
        <div className="container">
          <div className="careers-head"><p className="eyebrow" data-reveal>（关于本站）</p><img src="/images/team.webp" alt="" width="420" height="420" loading="lazy" data-reveal/></div>
          <h2 className="careers-title" id="about-title" data-reveal><span>留一点时间动手。</span><span>留一点时间阅读。</span><span>也留一点时间写字。</span></h2>
          <div className="contact-card" data-reveal>
            <h3>DAYUEZI。</h3>
            <p>我往前飞 飞过一片时间海。</p>
            <a className="github-profile" href={PROFILE.github}>
              <img src={PROFILE.avatar} alt="" width="36" height="36" loading="lazy" referrerPolicy="no-referrer"/>
              <span><strong>GitHub @{PROFILE.handle}</strong><small>{PROFILE.bio}</small></span>
              <span aria-hidden="true">↗</span>
            </a>
            <a href="#notes" className="contact-link" onClick={() => setFilter('全部')}>继续阅读<span className="contact-pill"><Arrow/></span></a>
          </div>
        </div>
      </section>
    </main>
    <footer className="footer light"><div className="ticker" aria-hidden="true"><div>{Array.from({length:24},(_,i)=><span key={i}>{MOTTO}</span>)}</div></div><a href="#home" className="footer-wordmark" aria-label="返回顶部"><Wordmark footer/></a><div className="container footer-bottom"><a className="footer-logo" href="#home">DAYUEZI</a><nav aria-label="页脚导航">{NAV.map(([id,label,sub])=><a href={`#${id}`} key={id}>{label}<small>{sub}</small></a>)}</nav></div><div className="container footer-legal"><span>© DAYUEZI</span><a href="#home">返回顶部 ↑</a></div></footer>

    <dialog className="article-dialog" ref={dialog} aria-labelledby="preview-title" onClose={() => setPreview(null)} onClick={event => { if (event.target === dialog.current) dialog.current.close(); }}>
      {preview && <article>
        <button className="dialog-close" type="button" onClick={() => dialog.current.close()} aria-label="关闭文章预览">×</button>
        <p>{preview.topic}</p>
        <h2 id="preview-title">{preview.title}</h2>
        <p>{preview.summary}</p>
        <Link className="more" href={'/notes/' + preview.slug} onClick={() => dialog.current.close()}><Arrow/>阅读全文</Link>
      </article>}
    </dialog>
  </div>;
}
