import React, { useEffect, useState } from 'react';
import IGCarousel from './components/IGCarousel';
import PasswordGate from './components/PasswordGate';
import './index.css';
import { motion, useScroll, useTransform, useMotionValueEvent } from 'framer-motion';
import ScrollAnimatedPost from './components/ScrollAnimatedPost';
import ScrollAnimatedHero from './components/ScrollAnimatedHero';
import Guestbook from './components/Guestbook';

function App() {
  useEffect(() => {
    const handleContextMenu = (e) => e.preventDefault();
    document.addEventListener('contextmenu', handleContextMenu);
    return () => {
      document.removeEventListener('contextmenu', handleContextMenu);
    };
  }, []);

  const [navHidden, setNavHidden] = useState(false);

  useEffect(() => {
    let lastScrollY = window.scrollY;
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > lastScrollY && currentScrollY > 50) {
        setNavHidden(true); // Scrolling down
      } else {
        setNavHidden(false); // Scrolling up
      }
      lastScrollY = currentScrollY;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <PasswordGate>
      <motion.nav 
        className="navbar"
        variants={{
          visible: { y: 0, opacity: 1, pointerEvents: "auto" },
          hidden: { y: "-100%", opacity: 0, pointerEvents: "none" }
        }}
        animate={navHidden ? "hidden" : "visible"}
        transition={{ duration: 0.35, ease: "easeInOut" }}
      >
        <a href="#" className="logo">
          <img src={`${import.meta.env.BASE_URL}logo.svg`} alt="Liam.CH Logo" style={{ height: '40px' }} />
        </a>
        <div className="nav-links">
          <a href="#home">首頁 (Home)</a>
          <a href="#featured">連載 (Featured)</a>
          <a href="#philosophy">理念 (Philosophy)</a>
          <a href="https://www.instagram.com/liwun.ch?igsh=MWRtMjFmYW5tYWFmOQ%3D%3D&utm_source=qr" target="_blank" rel="noopener noreferrer">前往我的 Instagram</a>
        </div>
      </motion.nav>

      <ScrollAnimatedHero id="home" className="hero">
        <div className="hero-content">
          <h1 className="hero-title">一期一會<br/><span className="hero-subtitle">瞳孔中映照出的畫面縮影，<br/>是我想靠近紀錄的風景。</span></h1>
        </div>
      </ScrollAnimatedHero>

      {/* Featured Long-form Post with Carousel */}
      
      {/* --- 新增：作者與理念區塊 (移至首頁) --- */}
      <section id="philosophy" className="philosophy-section top-philosophy">
        <div className="author-intro-block">
          <div className="profile-container">
            <img src={`${import.meta.env.BASE_URL}profile.jpg`} alt="Liam.CH" className="profile-image" />
          </div>
          <div className="philosophy-text">
            <p><b>「木漏日 (Komorebi)」</b></p>
            <p>這是日文中一個無法被單一外語精確翻譯的獨特詞彙，它的物理意義是「陽光穿透樹葉縫隙，灑落下來的光影」。但若將它與攝影結合，它正是我靈魂深處對於影像的完美寫照：</p>
            <br/>
            <p><b>光影的極度敏銳</b><br/>在猿田彥神社的旅途中我曾感悟：「疑惑什麼時候自己開始會注意窗邊的灰塵散落在光影中的畫面...什麼時候開始聞到冬天的味道總會想起那午後的斜陽。」這種對於「光線穿透障礙物所產生的細微變化」的迷戀，正是木漏日的本質。</p>
            <p><b>一期一會的具象化</b><br/>木漏日永遠不會出現兩次相同的形狀。它取決於那一秒鐘的風速、樹葉的搖曳、太陽的仰角。這完美呼應了「瞳孔中映照出的畫面縮影」——按下快門的那一刻，就是在捕捉這種稍縱即逝、永遠無法複製的脆弱光影。</p>
            <p><b>和寂 (Wabi-sabi) 的極致</b><br/>我追求的影像，不是刺眼的正午烈日，而是低對比、帶著微粒感、有呼吸感的隱晦光線。它完全契合了我捨棄過度飽和，追求通透、低反差色調的極簡攝影風格。</p>
          </div>
        </div>
        
        <div className="logo-philosophy-block">
          <div className="logo-display-container">
            <img src={`${import.meta.env.BASE_URL}komorebi_logo.svg`} alt="Komorebi Logo" className="display-logo" />
          </div>
          <div className="logo-philosophy">
            <span className="param-label">🖋️ 商標設計理念 (Logo Philosophy)</span>
            <p>這枚專屬商標結合了東方傳統與現代攝影的靈魂。</p>
            <p>底部的暗紅色方塊，取材自日本傳統的<b>「落款印 (Hanko)」</b>。邊緣刻意保留了不規則的毛邊與歲月侵蝕的痕跡，呼應著「和寂 (Wabi-sabi)」中接受不完美、擁抱時間流逝的美學精神。</p>
            <p>印泥中央鏤空的白色線條，則是極簡化的<b>「相機光圈與鏡頭」</b>，象徵著「瞳孔中映照出的畫面縮影」。當傳統印泥遇上現代鏡頭，代表著每一次按下快門，都是在為那稍縱即逝的「一期一會」蓋上永恆的印記。</p>
          </div>
        </div>
      </section>

      {/* --- 新增：卷軸式分區選單 --- */}
      <section className="emakimono-menu">
        <div className="scroll-wrapper">
          <a href="#region-0" className="scroll-item" onClick={(e) => { e.preventDefault(); document.getElementById('region-0').scrollIntoView({ behavior: 'smooth' }); }}><span className="vertical-text">伊勢</span></a>
          <a href="#region-1" className="scroll-item" onClick={(e) => { e.preventDefault(); document.getElementById('region-1').scrollIntoView({ behavior: 'smooth' }); }}><span className="vertical-text">熊野</span></a>
          <a href="#region-2" className="scroll-item" onClick={(e) => { e.preventDefault(); document.getElementById('region-2').scrollIntoView({ behavior: 'smooth' }); }}><span className="vertical-text">和歌山</span></a>
          <a href="#region-3" className="scroll-item" onClick={(e) => { e.preventDefault(); document.getElementById('region-3').scrollIntoView({ behavior: 'smooth' }); }}><span className="vertical-text">京阪</span></a>
          <a href="#region-4" className="scroll-item" onClick={(e) => { e.preventDefault(); document.getElementById('region-4').scrollIntoView({ behavior: 'smooth' }); }}><span className="vertical-text">山陽</span></a>
          <a href="#region-5" className="scroll-item" onClick={(e) => { e.preventDefault(); document.getElementById('region-5').scrollIntoView({ behavior: 'smooth' }); }}><span className="vertical-text">山陰</span></a>
          <a href="#region-6" className="scroll-item" onClick={(e) => { e.preventDefault(); document.getElementById('region-6').scrollIntoView({ behavior: 'smooth' }); }}><span className="vertical-text">滋賀</span></a>
        </div>
      </section>

      <section id="featured" className="featured-section">
        <h2 className="section-title">連載 ｜ FEATURED</h2>
        
        {/* Region: 伊勢 */}
        <div className="region-zone" data-region="ise">
<div id="region-0" className="region-divider">
          <h2 className="region-title">伊勢</h2>
        </div>
{/* Post: 0127三重縣伊勢市伊勢神宮外宮與內宮 */}
        <ScrollAnimatedPost id="post-1" className="post-container" style={{ marginTop: 'var(--spacing-lg)' }}>
          <div className="post-carousel">
            <IGCarousel images={[
              '/gallery/0127三重縣伊勢市伊勢神宮外宮與內宮/1.webp',
              '/gallery/0127三重縣伊勢市伊勢神宮外宮與內宮/2.webp',
              '/gallery/0127三重縣伊勢市伊勢神宮外宮與內宮/3.webp',
              '/gallery/0127三重縣伊勢市伊勢神宮外宮與內宮/4.webp',
              '/gallery/0127三重縣伊勢市伊勢神宮外宮與內宮/5.webp',
              '/gallery/0127三重縣伊勢市伊勢神宮外宮與內宮/6.webp',
              '/gallery/0127三重縣伊勢市伊勢神宮外宮與內宮/7.webp',
              '/gallery/0127三重縣伊勢市伊勢神宮外宮與內宮/8.webp',
              '/gallery/0127三重縣伊勢市伊勢神宮外宮與內宮/9.webp',
              '/gallery/0127三重縣伊勢市伊勢神宮外宮與內宮/10.webp',
              '/gallery/0127三重縣伊勢市伊勢神宮外宮與內宮/11.webp',
              '/gallery/0127三重縣伊勢市伊勢神宮外宮與內宮/12.webp',
              '/gallery/0127三重縣伊勢市伊勢神宮外宮與內宮/13.webp',
              '/gallery/0127三重縣伊勢市伊勢神宮外宮與內宮/14.webp',
              '/gallery/0127三重縣伊勢市伊勢神宮外宮與內宮/15.webp',
              '/gallery/0127三重縣伊勢市伊勢神宮外宮與內宮/16.webp',
              '/gallery/0127三重縣伊勢市伊勢神宮外宮與內宮/17.webp',
              '/gallery/0127三重縣伊勢市伊勢神宮外宮與內宮/18.webp',
              '/gallery/0127三重縣伊勢市伊勢神宮外宮與內宮/19.webp',
              '/gallery/0127三重縣伊勢市伊勢神宮外宮與內宮/20.webp'
            ]} />
          </div>
          <div className="post-text">
            <h3 className="post-title">2026.1.27-D1.三重縣伊勢市伊勢神宮 內宮．外宮</h3>
            
            <p>前一晚剛抵達大阪時還在擔憂會不會因為身體的疲憊，而耽誤了一早橫渡關西本線的列車班次，繼而帶著不小的焦慮入眠。</p>
            <p>在前往伊勢市的途中接獲Heeseonさん因為身體的因素無法會面，雖感遺憾，但身體為重，只是從台灣帶來的特產這次無法送到手上。</p>
            <p>很感謝去年7月Heeseonさん在安曇野的照顧，在異鄉能感受到媽媽般的溫暖是件備感窩心的事，至今心中仍是滿滿感謝。</p>
            <p>期盼下次到訪日本時能將這份感恩傳遞給她。</p>
            <p>接著回來聊聊伊勢神宮。</p>
            <p>伊勢神宮位於三重縣伊勢市，由內宮與外宮構成，供奉天照大神與豐受大神，是日本神道信仰的最高聖地。</p>
            <p>創建逾兩千年，長期由皇室奉祀，並以二十年一次的式年遷宮制度傳承信仰與建築技藝，被視為日本精神文化的源流。</p>
            <p>傳統參拜順序為先外宮（象徵生活根基），再內宮（象徵精神核心），寓意「先安身立命，再追求理想信仰」。</p>
            <p>在神道體系中，伊勢神宮以天照大神為主祭神，象徵皇室正統、國家秩序與太陽光明，定位為國家信仰中心；而出雲大社則供奉大國主命，象徵國土經營、緣結與民間信仰，代表地方與民生的精神核心。</p>
            <p>因此，兩者分別形成「伊勢＝天皇體系、出雲＝國土與人民體系」的對應關係，可視為「天與地」的信仰結構，共同構築日本神道最根本的雙核心體系，也使這一宮一社超越了一般神宮與神社的存在層級。</p>
            <p>（神域內禁止拍照，所以主殿都無法記錄，就只能拍拍周圍）</p>
          
            <div className="next-post-wrapper">
              <a href="#post-2" className="next-post-btn" onClick={(e) => {
                e.preventDefault();
                document.querySelector('#post-2').scrollIntoView({ behavior: 'smooth' });
              }}>前往下一篇 ⛩️</a>
            </div>
          </div>
                </ScrollAnimatedPost>
{/* Post: 0128三重縣伊勢市猿田彥神社 */}
        <ScrollAnimatedPost id="post-2" className="post-container" style={{ marginTop: 'var(--spacing-lg)' }}>
          <div className="post-carousel">
            <IGCarousel images={[
              '/gallery/0128三重縣伊勢市猿田彥神社/1.webp',
              '/gallery/0128三重縣伊勢市猿田彥神社/2.webp',
              '/gallery/0128三重縣伊勢市猿田彥神社/3.webp',
              '/gallery/0128三重縣伊勢市猿田彥神社/4.webp',
              '/gallery/0128三重縣伊勢市猿田彥神社/5.webp',
              '/gallery/0128三重縣伊勢市猿田彥神社/6.webp',
              '/gallery/0128三重縣伊勢市猿田彥神社/7.webp',
              '/gallery/0128三重縣伊勢市猿田彥神社/8.webp',
              '/gallery/0128三重縣伊勢市猿田彥神社/9.webp'
            ]} />
          </div>
          <div className="post-text">
            <h3 className="post-title">2026.1.28 三重縣伊勢市猿田彥神社</h3>
            
            <p>有時候總會問問自己是什麼時候開始特別在意周圍的變化。五年前嗎、亦或是十年前？怎麼想都沒有頭緒。</p>
            <p>疑惑什麼時候自己開始會注意窗邊的灰塵散落在光影中的畫面；疑惑什麼時候自己開始會注意路邊那叢花朵上的蜜蜂。</p>
            <p>什麼時候開始聞到冬天的味道總會想起那午後的斜陽；什麼時候開始思緒總能牽引到走廊上曬太陽的那段時光。</p>
            <p>就在那條午後陽光輕灑的道路上走到底，是全日本猿田彥信仰的總社。猿田彥大神本質上就是「掌管道路與人生方向的神明」，能指引迷茫或是尚無頭緒的人們方向。</p>
            <p>於是，我便在此祈求重視的人們一切順利。</p>
          
            <div className="next-post-wrapper">
              <a href="#post-3" className="next-post-btn" onClick={(e) => {
                e.preventDefault();
                document.querySelector('#post-3').scrollIntoView({ behavior: 'smooth' });
              }}>前往下一篇 ⛩️</a>
            </div>
          </div>
                </ScrollAnimatedPost>
{/* Post: 0128伊勢市二見町二見興玉神社與龍宮社 */}
        <ScrollAnimatedPost id="post-3" className="post-container" style={{ marginTop: 'var(--spacing-lg)' }}>
          <div className="post-carousel">
            <IGCarousel images={[
              '/gallery/0128伊勢市二見町二見興玉神社與龍宮社/1.webp',
              '/gallery/0128伊勢市二見町二見興玉神社與龍宮社/2.webp',
              '/gallery/0128伊勢市二見町二見興玉神社與龍宮社/3.webp',
              '/gallery/0128伊勢市二見町二見興玉神社與龍宮社/4.webp',
              '/gallery/0128伊勢市二見町二見興玉神社與龍宮社/5.webp',
              '/gallery/0128伊勢市二見町二見興玉神社與龍宮社/6.webp',
              '/gallery/0128伊勢市二見町二見興玉神社與龍宮社/7.webp',
              '/gallery/0128伊勢市二見町二見興玉神社與龍宮社/8.webp',
              '/gallery/0128伊勢市二見町二見興玉神社與龍宮社/9.webp',
              '/gallery/0128伊勢市二見町二見興玉神社與龍宮社/10.webp',
              '/gallery/0128伊勢市二見町二見興玉神社與龍宮社/11.webp',
              '/gallery/0128伊勢市二見町二見興玉神社與龍宮社/12.webp',
              '/gallery/0128伊勢市二見町二見興玉神社與龍宮社/13.webp',
              '/gallery/0128伊勢市二見町二見興玉神社與龍宮社/14.webp',
              '/gallery/0128伊勢市二見町二見興玉神社與龍宮社/15.webp',
              '/gallery/0128伊勢市二見町二見興玉神社與龍宮社/16.webp',
              '/gallery/0128伊勢市二見町二見興玉神社與龍宮社/17.webp',
              '/gallery/0128伊勢市二見町二見興玉神社與龍宮社/18.webp',
              '/gallery/0128伊勢市二見町二見興玉神社與龍宮社/19.webp',
              '/gallery/0128伊勢市二見町二見興玉神社與龍宮社/20.webp'
            ]} />
          </div>
          <div className="post-text">
            <h3 className="post-title">2026.1.28 伊勢市二見町 二見興玉神社與龍宮社</h3>
            
            <p>冬季伊勢灣吹來的風總帶著蕭瑟，又或許各地的海在冬天都是這樣的感覺吧。</p>
            <p>今日是旅程的第三日，身體與心理慢慢進入了較為平穩的狀態。</p>
            <p>開始注意到這次踏足的區域中，公車司機與清潔人員大多都是白髮蒼蒼的資深工作者。</p>
            <p>一股打從心底的不捨毫無理由的升起，不過一想到我是站在自己文化的角度來看，就覺得不應這麼快就帶入到自己的價值之中。</p>
            <p>索性懷揣著這種複雜的矛盾，繼續邊走邊感受。</p>
            <p>——</p>
            <p>二見興玉神社位於三重縣伊勢市二見浦海岸，是伊勢地區最重要的禊信仰中心之一，而禊其實是具有「淨身」的含意。信仰發展在平安時代以前，而江戶時代開始參拜者就慢慢開始變多，而且是急遽增長。</p>
            <p>神社前方海上的夫婦岩也同是具有重要意義的景觀，被視為迎接太陽與天照大神的神聖門戶。</p>
          
            <div className="next-post-wrapper">
              <a href="#post-4" className="next-post-btn" onClick={(e) => {
                e.preventDefault();
                document.querySelector('#post-4').scrollIntoView({ behavior: 'smooth' });
              }}>前往下一篇 ⛩️</a>
            </div>
          </div>
                </ScrollAnimatedPost>

        {/* Region: 熊野 */}
        </div>
<div className="region-zone" data-region="kumano">
<div id="region-1" className="region-divider">
          <h2 className="region-title">熊野</h2>
        </div>
{/* Post: 0129和歌山縣東牟婁郡那智勝浦町熊野那智大社、青岸渡寺與飛瀧神社 */}
        <ScrollAnimatedPost id="post-4" className="post-container" style={{ marginTop: 'var(--spacing-lg)' }}>
          <div className="post-carousel">
            <IGCarousel images={[
              '/gallery/0129和歌山縣東牟婁郡那智勝浦町熊野那智大社、青岸渡寺與飛瀧神社/1.webp',
              '/gallery/0129和歌山縣東牟婁郡那智勝浦町熊野那智大社、青岸渡寺與飛瀧神社/2.webp',
              '/gallery/0129和歌山縣東牟婁郡那智勝浦町熊野那智大社、青岸渡寺與飛瀧神社/3.webp',
              '/gallery/0129和歌山縣東牟婁郡那智勝浦町熊野那智大社、青岸渡寺與飛瀧神社/4.webp',
              '/gallery/0129和歌山縣東牟婁郡那智勝浦町熊野那智大社、青岸渡寺與飛瀧神社/5.webp',
              '/gallery/0129和歌山縣東牟婁郡那智勝浦町熊野那智大社、青岸渡寺與飛瀧神社/6.webp',
              '/gallery/0129和歌山縣東牟婁郡那智勝浦町熊野那智大社、青岸渡寺與飛瀧神社/7.webp',
              '/gallery/0129和歌山縣東牟婁郡那智勝浦町熊野那智大社、青岸渡寺與飛瀧神社/8.webp',
              '/gallery/0129和歌山縣東牟婁郡那智勝浦町熊野那智大社、青岸渡寺與飛瀧神社/9.webp',
              '/gallery/0129和歌山縣東牟婁郡那智勝浦町熊野那智大社、青岸渡寺與飛瀧神社/10.webp',
              '/gallery/0129和歌山縣東牟婁郡那智勝浦町熊野那智大社、青岸渡寺與飛瀧神社/11.webp',
              '/gallery/0129和歌山縣東牟婁郡那智勝浦町熊野那智大社、青岸渡寺與飛瀧神社/12.webp',
              '/gallery/0129和歌山縣東牟婁郡那智勝浦町熊野那智大社、青岸渡寺與飛瀧神社/13.webp',
              '/gallery/0129和歌山縣東牟婁郡那智勝浦町熊野那智大社、青岸渡寺與飛瀧神社/14.webp',
              '/gallery/0129和歌山縣東牟婁郡那智勝浦町熊野那智大社、青岸渡寺與飛瀧神社/15.webp',
              '/gallery/0129和歌山縣東牟婁郡那智勝浦町熊野那智大社、青岸渡寺與飛瀧神社/16.webp',
              '/gallery/0129和歌山縣東牟婁郡那智勝浦町熊野那智大社、青岸渡寺與飛瀧神社/17.webp',
              '/gallery/0129和歌山縣東牟婁郡那智勝浦町熊野那智大社、青岸渡寺與飛瀧神社/18.webp',
              '/gallery/0129和歌山縣東牟婁郡那智勝浦町熊野那智大社、青岸渡寺與飛瀧神社/19.webp',
              '/gallery/0129和歌山縣東牟婁郡那智勝浦町熊野那智大社、青岸渡寺與飛瀧神社/20.webp'
            ]} />
          </div>
          <div className="post-text">
            <h3 className="post-title">0129和歌山縣東牟婁郡那智勝浦町熊野那智大社、青岸渡寺與飛瀧神社</h3>
            
            <p>在餐廳裡、住宿中，也能發現工作人員敬業的工作態度。</p>
            <p>吃著飯的同時，默默看著他們將使用率不一的備用碗盤整理、對齊；看著他們彼此之間都沒有聊天等工作之外的表現，而是盡可能在自己的職責之中找到可以做的事，這讓我不得不在心裡反問自己：「我做得到嗎？」我想：「我做不到。」</p>
            <p>一方面為著如此的工作態度肅然起敬；一方面則對如此勤奮的氛圍感到壓抑。</p>
            <p>就好似曾經因為失眠整晚無法入睡，剛好那時也是冬天，清晨在加路蘭看日出時那種大海黑藍的恐懼。</p>
            <p>——</p>
            <p>下午踏上那智山，走著登道階梯的每一步，都可以感受到冷空氣直竄入鼻腔，呼著大口白煙，掩不住心底那份激動，期盼已久的熊野三山參拜，就從那智大社開始。</p>
            <p>熊野那智大社 主祭神為「熊野夫須美大神（伊邪那美命）」，象徵著—生命、再生與淨化，是呈現母性力量的神祇。</p>
            <p>而那智大社的信仰源頭來自高達133公尺的「那智瀑布」， 同時也是飛瀧神社所供奉的神體。在古代人們相信「自然即神明」，先有對瀑布與山林的敬畏，後來才逐漸形成神社體系，呈現出典型的「原始神道」樣貌。</p>
          
            <div className="next-post-wrapper">
              <a href="#post-5" className="next-post-btn" onClick={(e) => {
                e.preventDefault();
                document.querySelector('#post-5').scrollIntoView({ behavior: 'smooth' });
              }}>前往下一篇 ⛩️</a>
            </div>
          </div>
                </ScrollAnimatedPost>
{/* Post: 0129東牟婁郡那智勝浦町 */}
        <ScrollAnimatedPost id="post-5" className="post-container" style={{ marginTop: 'var(--spacing-lg)' }}>
          <div className="post-carousel">
            <IGCarousel images={[
              '/gallery/0129東牟婁郡那智勝浦町/1.webp',
              '/gallery/0129東牟婁郡那智勝浦町/2.webp',
              '/gallery/0129東牟婁郡那智勝浦町/3.webp',
              '/gallery/0129東牟婁郡那智勝浦町/4.webp',
              '/gallery/0129東牟婁郡那智勝浦町/5.webp',
              '/gallery/0129東牟婁郡那智勝浦町/6.webp',
              '/gallery/0129東牟婁郡那智勝浦町/7.webp',
              '/gallery/0129東牟婁郡那智勝浦町/8.webp',
              '/gallery/0129東牟婁郡那智勝浦町/9.webp',
              '/gallery/0129東牟婁郡那智勝浦町/10.webp',
              '/gallery/0129東牟婁郡那智勝浦町/11.webp',
              '/gallery/0129東牟婁郡那智勝浦町/12.webp',
              '/gallery/0129東牟婁郡那智勝浦町/13.webp',
              '/gallery/0129東牟婁郡那智勝浦町/14.webp',
              '/gallery/0129東牟婁郡那智勝浦町/15.webp',
              '/gallery/0129東牟婁郡那智勝浦町/16.webp',
              '/gallery/0129東牟婁郡那智勝浦町/17.webp',
              '/gallery/0129東牟婁郡那智勝浦町/18.webp',
              '/gallery/0129東牟婁郡那智勝浦町/19.webp'
            ]} />
          </div>
          <div className="post-text">
            <h3 className="post-title">0130 東牟婁郡那智勝浦町</h3>
            
            <p>在海港小鎮居住的一晚，距離最近的便利商店，也要走上十分鐘有餘。路上行人稀少，海鳥卻比居民還多；遊客之中，除了我，只見過一對母女。</p>
            <p>看著海鮮市場的老闆招呼著來往的車輛，實際停留的人卻寥寥無幾。那一刻，心裡又浮上一絲苦澀——又開始了，我那多情的思緒。</p>
          
            <div className="next-post-wrapper">
              <a href="#post-6" className="next-post-btn" onClick={(e) => {
                e.preventDefault();
                document.querySelector('#post-6').scrollIntoView({ behavior: 'smooth' });
              }}>前往下一篇 ⛩️</a>
            </div>
          </div>
                </ScrollAnimatedPost>
{/* Post: 0130和歌山縣新宮市熊野速玉大社 */}
        <ScrollAnimatedPost id="post-6" className="post-container" style={{ marginTop: 'var(--spacing-lg)' }}>
          <div className="post-carousel">
            <IGCarousel images={[
              '/gallery/0130和歌山縣新宮市熊野速玉大社/1.webp',
              '/gallery/0130和歌山縣新宮市熊野速玉大社/2.webp',
              '/gallery/0130和歌山縣新宮市熊野速玉大社/3.webp',
              '/gallery/0130和歌山縣新宮市熊野速玉大社/4.webp',
              '/gallery/0130和歌山縣新宮市熊野速玉大社/5.webp',
              '/gallery/0130和歌山縣新宮市熊野速玉大社/6.webp',
              '/gallery/0130和歌山縣新宮市熊野速玉大社/7.webp',
              '/gallery/0130和歌山縣新宮市熊野速玉大社/8.webp',
              '/gallery/0130和歌山縣新宮市熊野速玉大社/9.webp',
              '/gallery/0130和歌山縣新宮市熊野速玉大社/10.webp',
              '/gallery/0130和歌山縣新宮市熊野速玉大社/11.webp',
              '/gallery/0130和歌山縣新宮市熊野速玉大社/12.webp',
              '/gallery/0130和歌山縣新宮市熊野速玉大社/13.webp',
              '/gallery/0130和歌山縣新宮市熊野速玉大社/14.webp',
              '/gallery/0130和歌山縣新宮市熊野速玉大社/15.webp',
              '/gallery/0130和歌山縣新宮市熊野速玉大社/16.webp',
              '/gallery/0130和歌山縣新宮市熊野速玉大社/17.webp',
              '/gallery/0130和歌山縣新宮市熊野速玉大社/18.webp',
              '/gallery/0130和歌山縣新宮市熊野速玉大社/19.webp'
            ]} />
          </div>
          <div className="post-text">
            <h3 className="post-title">0130 和歌山縣新宮市熊野速玉大社</h3>
            
            <p>前往熊野速玉大社的途中，巧遇同住勝浦古民家的美系母女。在這座幾乎遇不見什麼人的小鎮裡，這樣的重逢，為旅程增添了一些溫度。</p>
            <p>沒有交談，沒有靠近。</p>
            <p>只是在人群稀疏的小路上，彼此的視線短暫交會。</p>
            <p>即使沒有交集，卻也讓孤獨悄悄變得輕了一些。</p>
            <p>遇見了一種踏實的安心感。</p>
            <p>作為「熊野三山」之一，速玉大社象徵著生命循環、重生與復甦，主祭神為速玉大神與結神，代表天地生成、靈魂甦醒與新生力量，被視為「讓一切重新流動起來」的神聖之地，更是「重新出發的起點」。</p>
            <p>神社原本坐落於熊野川畔，與水域信仰緊密相連，</p>
            <p>展現熊野古老的特色——「自然即神，山川皆聖。」</p>
            <p>停滯的壓抑，重新流動，慢慢轉化，排空自己，重新出發。</p>
          
            <div className="next-post-wrapper">
              <a href="#post-7" className="next-post-btn" onClick={(e) => {
                e.preventDefault();
                document.querySelector('#post-7').scrollIntoView({ behavior: 'smooth' });
              }}>前往下一篇 ⛩️</a>
            </div>
          </div>
                </ScrollAnimatedPost>
{/* Post: 0130和歌山縣田邊市熊野本宮大社與大齋原 */}
        <ScrollAnimatedPost id="post-7" className="post-container" style={{ marginTop: 'var(--spacing-lg)' }}>
          <div className="post-carousel">
            <IGCarousel images={[
              '/gallery/0130和歌山縣田邊市熊野本宮大社與大齋原/1.webp',
              '/gallery/0130和歌山縣田邊市熊野本宮大社與大齋原/2.webp',
              '/gallery/0130和歌山縣田邊市熊野本宮大社與大齋原/3.webp',
              '/gallery/0130和歌山縣田邊市熊野本宮大社與大齋原/4.webp',
              '/gallery/0130和歌山縣田邊市熊野本宮大社與大齋原/5.webp',
              '/gallery/0130和歌山縣田邊市熊野本宮大社與大齋原/6.webp',
              '/gallery/0130和歌山縣田邊市熊野本宮大社與大齋原/7.webp',
              '/gallery/0130和歌山縣田邊市熊野本宮大社與大齋原/8.webp',
              '/gallery/0130和歌山縣田邊市熊野本宮大社與大齋原/9.webp',
              '/gallery/0130和歌山縣田邊市熊野本宮大社與大齋原/10.webp',
              '/gallery/0130和歌山縣田邊市熊野本宮大社與大齋原/11.webp',
              '/gallery/0130和歌山縣田邊市熊野本宮大社與大齋原/12.webp',
              '/gallery/0130和歌山縣田邊市熊野本宮大社與大齋原/13.webp',
              '/gallery/0130和歌山縣田邊市熊野本宮大社與大齋原/14.webp',
              '/gallery/0130和歌山縣田邊市熊野本宮大社與大齋原/15.webp',
              '/gallery/0130和歌山縣田邊市熊野本宮大社與大齋原/16.webp',
              '/gallery/0130和歌山縣田邊市熊野本宮大社與大齋原/17.webp',
              '/gallery/0130和歌山縣田邊市熊野本宮大社與大齋原/18.webp',
              '/gallery/0130和歌山縣田邊市熊野本宮大社與大齋原/19.webp',
              '/gallery/0130和歌山縣田邊市熊野本宮大社與大齋原/20.webp'
            ]} />
          </div>
          <div className="post-text">
            <h3 className="post-title">0130和歌山縣田邊市熊野本宮大社與大齋原</h3>
            
            <p>熊野三山由熊野本宮大社、熊野速玉大社與熊野那智大社構成，是結合山岳、水域與瀑布信仰的聖地體系，象徵死亡、淨化與重生的精神歷程。透過熊野古道連結三山，形成日本最具轉化力量的朝聖信仰。</p>
            <p>本宮大社參拜者雖然絡繹不絕，不乏信徒、徒步者以及世界各地的遊客，大家不約而同在這一片廣域的淨化之地靜靜的感受、欣賞大自然與人文的餽贈。</p>
            <p>一切都是那麼的乾淨、安穩與平和。</p>
            <p>熊野本宮大社 是「熊野三山」的精神中樞， 主祭神為家都美御子大神（素戔嗚尊系統），象徵生命循環、靈魂歸返與重生更新。</p>
            <p>自古以來，這裡被視為「亡者與生者交會之地」，也是歷代上皇、貴族、庶民朝聖的終點。</p>
            <p>值得一提的是原本的鎮座地—大斎原，位於熊野川與音無川交會處，因水災遷座後，大斎原仍被保留為「信仰原點」，是最原始的熊野神域。</p>
            <p>在熊野信仰中，那智代表自然神力；本宮代表靈魂歸宿；速玉代表生命更新。</p>
            <p>而本宮正是—「走過人生旅途後，回歸本源的地方」。</p>
          
            <div className="next-post-wrapper">
              <a href="#post-8" className="next-post-btn" onClick={(e) => {
                e.preventDefault();
                document.querySelector('#post-8').scrollIntoView({ behavior: 'smooth' });
              }}>前往下一篇 ⛩️</a>
            </div>
          </div>
                </ScrollAnimatedPost>

        {/* Region: 和歌山 */}
        </div>
<div className="region-zone" data-region="wakayama">
<div id="region-2" className="region-divider">
          <h2 className="region-title">和歌山</h2>
        </div>
{/* Post: 0131和歌山縣伊都郡葛城町紀伊國一宮丹生都比売神社 */}
        <ScrollAnimatedPost id="post-8" className="post-container" style={{ marginTop: 'var(--spacing-lg)' }}>
          <div className="post-carousel">
            <IGCarousel images={[
              '/gallery/0131和歌山縣伊都郡葛城町紀伊國一宮丹生都比売神社/1.webp',
              '/gallery/0131和歌山縣伊都郡葛城町紀伊國一宮丹生都比売神社/2.webp',
              '/gallery/0131和歌山縣伊都郡葛城町紀伊國一宮丹生都比売神社/3.webp',
              '/gallery/0131和歌山縣伊都郡葛城町紀伊國一宮丹生都比売神社/4.webp',
              '/gallery/0131和歌山縣伊都郡葛城町紀伊國一宮丹生都比売神社/5.webp',
              '/gallery/0131和歌山縣伊都郡葛城町紀伊國一宮丹生都比売神社/6.webp',
              '/gallery/0131和歌山縣伊都郡葛城町紀伊國一宮丹生都比売神社/7.webp',
              '/gallery/0131和歌山縣伊都郡葛城町紀伊國一宮丹生都比売神社/8.webp',
              '/gallery/0131和歌山縣伊都郡葛城町紀伊國一宮丹生都比売神社/9.webp',
              '/gallery/0131和歌山縣伊都郡葛城町紀伊國一宮丹生都比売神社/10.webp',
              '/gallery/0131和歌山縣伊都郡葛城町紀伊國一宮丹生都比売神社/11.webp',
              '/gallery/0131和歌山縣伊都郡葛城町紀伊國一宮丹生都比売神社/12.webp',
              '/gallery/0131和歌山縣伊都郡葛城町紀伊國一宮丹生都比売神社/13.webp',
              '/gallery/0131和歌山縣伊都郡葛城町紀伊國一宮丹生都比売神社/14.webp',
              '/gallery/0131和歌山縣伊都郡葛城町紀伊國一宮丹生都比売神社/15.webp',
              '/gallery/0131和歌山縣伊都郡葛城町紀伊國一宮丹生都比売神社/16.webp',
              '/gallery/0131和歌山縣伊都郡葛城町紀伊國一宮丹生都比売神社/17.webp',
              '/gallery/0131和歌山縣伊都郡葛城町紀伊國一宮丹生都比売神社/18.webp',
              '/gallery/0131和歌山縣伊都郡葛城町紀伊國一宮丹生都比売神社/19.webp',
              '/gallery/0131和歌山縣伊都郡葛城町紀伊國一宮丹生都比売神社/20.webp'
            ]} />
          </div>
          <div className="post-text">
            <h3 className="post-title">0131和歌山縣伊都郡葛城町紀伊國一宮丹生都比売神社</h3>
            
            <p>當天離開地區巴士，踏上陸地的那一刻，迎來了這趟訪日的第一場雪。</p>
            <p>雪落得突然，風也毫不客氣。</p>
            <p>停車場裡負責指揮的，是一位伯伯。</p>
            <p>（這趟旅程至今遇見的管理人員幾乎都是這樣的伯伯們）</p>
            <p>在我停留的兩個多小時裡，他始終站在風雪之中，一次又一次地揮手、引導、鞠躬，招呼著來往參拜的車輛。沒有看見他坐下休息，也沒有多餘的動作，只是專注而盡責地，完成屬於自己的工作。</p>
            <p>雪持續落著，而他依舊站著。</p>
            <p>我默默地注視著他許久。在寒風與細雪之間，那份安靜而踏實的身影，比飄落的雪還要觸及我的內心。</p>
            <p>我由衷敬佩對於在平凡位置上依然全心全意的人。</p>
            <p>和歌山縣伊都郡葛城町紀伊國一宮—丹生都比売神社</p>
            <p>丹生都比売神社的創建可追溯至律令國家成立之前的山岳自然信仰，約在古墳時代後期至飛鳥時代之間，為紀伊國最高社格的神社。</p>
            <p>主祭神為丹生都比売大神。祂不僅象徵此地土地與血脈的力量，同時也是高野山的守護神。</p>
            <p>相傳在弘法大師開創高野山之前，曾先向丹生都比売大神祈請結界與庇護，因此這片山域，成為神佛習合的重要象徵。</p>
            <p>踏足此地時，感受到的是一種沉穩而內斂的寧靜。彷彿那存在已久的庇佑，在歲月之中靜靜醞釀。</p>
          
            <div className="next-post-wrapper">
              <a href="#post-9" className="next-post-btn" onClick={(e) => {
                e.preventDefault();
                document.querySelector('#post-9').scrollIntoView({ behavior: 'smooth' });
              }}>前往下一篇 ⛩️</a>
            </div>
          </div>
                </ScrollAnimatedPost>
{/* Post: 0131和歌山縣和歌山市和歌山城 */}
        <ScrollAnimatedPost id="post-9" className="post-container" style={{ marginTop: 'var(--spacing-lg)' }}>
          <div className="post-carousel">
            <IGCarousel images={[
              '/gallery/0131和歌山縣和歌山市和歌山城/1.webp',
              '/gallery/0131和歌山縣和歌山市和歌山城/2.webp',
              '/gallery/0131和歌山縣和歌山市和歌山城/3.webp',
              '/gallery/0131和歌山縣和歌山市和歌山城/4.webp',
              '/gallery/0131和歌山縣和歌山市和歌山城/5.webp',
              '/gallery/0131和歌山縣和歌山市和歌山城/6.webp',
              '/gallery/0131和歌山縣和歌山市和歌山城/7.webp',
              '/gallery/0131和歌山縣和歌山市和歌山城/8.webp',
              '/gallery/0131和歌山縣和歌山市和歌山城/9.webp',
              '/gallery/0131和歌山縣和歌山市和歌山城/10.webp',
              '/gallery/0131和歌山縣和歌山市和歌山城/11.webp',
              '/gallery/0131和歌山縣和歌山市和歌山城/12.webp',
              '/gallery/0131和歌山縣和歌山市和歌山城/13.webp',
              '/gallery/0131和歌山縣和歌山市和歌山城/14.webp',
              '/gallery/0131和歌山縣和歌山市和歌山城/15.webp',
              '/gallery/0131和歌山縣和歌山市和歌山城/16.webp',
              '/gallery/0131和歌山縣和歌山市和歌山城/17.webp',
              '/gallery/0131和歌山縣和歌山市和歌山城/18.webp',
              '/gallery/0131和歌山縣和歌山市和歌山城/19.webp',
              '/gallery/0131和歌山縣和歌山市和歌山城/20.webp'
            ]} />
          </div>
          <div className="post-text">
            <h3 className="post-title">0131 和歌山縣和歌山市 和歌山城</h3>
            
            <p>在登上虎伏山最高處前，先遇見了四隻花色截然不同的貓。</p>
            <p>一隻靜靜躲在城牆外的夾角；一隻伏在石階旁的山坡上，睜著眼打量行人；一白一黑，則在城池一側安心享用老奶奶們準備好的美味。</p>
            <p>夕陽落下時，光線沿著城牆緩緩鋪展，也落在了牠們打盹的片刻上。</p>
            <p>那一瞬成為當日最溫柔的一抹感觸。</p>
            <p>和歌山城初建於16世紀，由豐臣秀長所築。</p>
            <p>江戶時代成為德川御三家之一紀州德川家的居城，與尾張、水戶並列，地位顯赫。</p>
            <p>城坐落於虎伏山頂，遠望可見紀之川與城市街景。</p>
            <p>若是春櫻盛放，粉色想必會將整座城池輕輕包裹起來。</p>
            <p>那樣的時節，應該很美吧！</p>
          
            <div className="next-post-wrapper">
              <a href="#post-10" className="next-post-btn" onClick={(e) => {
                e.preventDefault();
                document.querySelector('#post-10').scrollIntoView({ behavior: 'smooth' });
              }}>前往下一篇 ⛩️</a>
            </div>
          </div>
                </ScrollAnimatedPost>
{/* Post: 0131和歌山縣和歌山市日前神宮・國懸神宮 */}
        <ScrollAnimatedPost id="post-10" className="post-container" style={{ marginTop: 'var(--spacing-lg)' }}>
          <div className="post-carousel">
            <IGCarousel images={[
              '/gallery/0131和歌山縣和歌山市日前神宮・國懸神宮/1.webp',
              '/gallery/0131和歌山縣和歌山市日前神宮・國懸神宮/2.webp',
              '/gallery/0131和歌山縣和歌山市日前神宮・國懸神宮/3.webp',
              '/gallery/0131和歌山縣和歌山市日前神宮・國懸神宮/4.webp',
              '/gallery/0131和歌山縣和歌山市日前神宮・國懸神宮/5.webp',
              '/gallery/0131和歌山縣和歌山市日前神宮・國懸神宮/6.webp'
            ]} />
          </div>
          <div className="post-text">
            <h3 className="post-title">0131和歌山縣和歌山市日前神宮・國懸神宮</h3>
            
            <p>抵達日前神宮・國懸神宮時，冬日暖陽正斜斜落下。</p>
            <p>參拜的人一隻手掌便數得完。各自安靜而專注地站在信仰之前。</p>
            <p>他們低頭、合掌、停留。那樣的神情，很慢，很虔誠。</p>
            <p>不知為何，心裡原本隱隱作響的某處空缺，也漸漸安靜下來。像是有什麼被輕輕放回原位，如此默默，如此毫無來由。</p>
            <p>冬陽落在肩上。林間的風穿過雜亂點綴的枝葉。</p>
            <p>我站著，什麼也沒做。只是讓自己待在這裡，單純的待在這裡。</p>
            <p>日前神宮・國懸神宮為兩座神宮並立於同一境內，合稱日前宮。</p>
            <p>日前神宮主祀「日前大神」，國懸神宮主祀「國懸大神」，兩者皆與天照大神信仰體系相連，在神話中象徵著「日之光明」以及「國土安定」。</p>
            <p>相傳在神武東征之前，此地便已存在古老祭祀。</p>
            <p>屬於律令國家成立以前的在地信仰核心，後來納入國家神祇體系之中。</p>
          
            <div className="next-post-wrapper">
              <a href="#post-11" className="next-post-btn" onClick={(e) => {
                e.preventDefault();
                document.querySelector('#post-11').scrollIntoView({ behavior: 'smooth' });
              }}>前往下一篇 ⛩️</a>
            </div>
          </div>
                </ScrollAnimatedPost>
{/* Post: 0131和歌山縣和歌山市紀伊國一之宮 伊太祁曾神社 */}
        <ScrollAnimatedPost id="post-11" className="post-container" style={{ marginTop: 'var(--spacing-lg)' }}>
          <div className="post-carousel">
            <IGCarousel images={[
              '/gallery/0131和歌山縣和歌山市紀伊國一之宮 伊太祁曾神社/1.webp',
              '/gallery/0131和歌山縣和歌山市紀伊國一之宮 伊太祁曾神社/2.webp',
              '/gallery/0131和歌山縣和歌山市紀伊國一之宮 伊太祁曾神社/3.webp',
              '/gallery/0131和歌山縣和歌山市紀伊國一之宮 伊太祁曾神社/4.webp',
              '/gallery/0131和歌山縣和歌山市紀伊國一之宮 伊太祁曾神社/5.webp',
              '/gallery/0131和歌山縣和歌山市紀伊國一之宮 伊太祁曾神社/6.webp',
              '/gallery/0131和歌山縣和歌山市紀伊國一之宮 伊太祁曾神社/7.webp',
              '/gallery/0131和歌山縣和歌山市紀伊國一之宮 伊太祁曾神社/8.webp',
              '/gallery/0131和歌山縣和歌山市紀伊國一之宮 伊太祁曾神社/9.webp',
              '/gallery/0131和歌山縣和歌山市紀伊國一之宮 伊太祁曾神社/10.webp',
              '/gallery/0131和歌山縣和歌山市紀伊國一之宮 伊太祁曾神社/11.webp'
            ]} />
          </div>
          <div className="post-text">
            <h3 className="post-title">0131 和歌山縣和歌山市紀伊國一之宮 伊太祁曾神社</h3>
            
            <p>在那座因貓咪站長而聞名的小站下車後，再步行一段時間便能抵達伊太祁曾神社。</p>
            <p>望向車站一隅，能看到貓咪站長靜靜待在牆邊的小空間裡。</p>
            <p>圍繞著牠的是此起彼落的人聲與相機快門聲。</p>
            <p>有人駐足、有人大聲說笑，甚至有人拍打隔板，只為喚牠看向鏡頭。</p>
            <p>看到那樣的光景，心裡實在非常鬱悶。</p>
            <p>如果自己是那隻貓，長時間置身於這樣的喧鬧之中，一定會感到煩躁與不安吧。</p>
            <p>所以我沒有上前湊近，只是靜靜站在一旁、在人群之外，替牠留一點距離。</p>
            <p>默默為牠祈求平安與安穩，同時也在心中埋怨那些失了分寸的舉動。</p>
            <p>不是想著該如何靠近，而是可以思考如何溫柔地保留距離。</p>
            <p>若說紀伊山地的信仰多與水、再生、淨化相關，那麼伊太祁曾神社就是這大地、森林的源頭。</p>
            <p>創建時期落在彌生時代末期至古墳時代初期，為紀伊國最高社格的神社之一。</p>
            <p>主祭神五十猛命，相傳自高天原降臨，將樹木播種於大地，使荒野化為森林，因此被尊為木之神。</p>
          
            <div className="next-post-wrapper">
              <a href="#post-12" className="next-post-btn" onClick={(e) => {
                e.preventDefault();
                document.querySelector('#post-12').scrollIntoView({ behavior: 'smooth' });
              }}>前往下一篇 ⛩️</a>
            </div>
          </div>
                </ScrollAnimatedPost>

        {/* Region: 京阪 */}
        </div>
<div className="region-zone" data-region="keihan">
<div id="region-3" className="region-divider">
          <h2 className="region-title">京阪</h2>
        </div>
{/* Post: 0205京都府宮津市由良川 */}
        <ScrollAnimatedPost id="post-12" className="post-container" style={{ marginTop: 'var(--spacing-lg)' }}>
          <div className="post-carousel">
            <IGCarousel images={[
              '/gallery/0205京都府宮津市由良川/1.webp',
              '/gallery/0205京都府宮津市由良川/2.webp',
              '/gallery/0205京都府宮津市由良川/3.webp',
              '/gallery/0205京都府宮津市由良川/4.webp',
              '/gallery/0205京都府宮津市由良川/5.webp',
              '/gallery/0205京都府宮津市由良川/6.webp',
              '/gallery/0205京都府宮津市由良川/7.webp'
            ]} />
          </div>
          <div className="post-text">
            <h3 className="post-title">0205-D10. 京都府宮津市由良川</h3>
            
            <p>京都丹後鐵道宮舞線連接宮津市與舞鶴市，其中跨越由良川河口鐵橋一段最讓我印象深刻。</p>
            <p>這座鐵橋一側是河流入海口，另一側就是日本海的海岸線。</p>
            <p>當列車緩緩通過時，窗外同時能看見河川、沙洲與大海交會的景色。若是在晴天，海面與天空幾乎連成一片，列車彷彿漂浮在水與光之間，因此常被旅人稱為「海上列車」。</p>
            <p>也因此，這裡被許多鐵道迷與遊客視為京都北部最具代表性的鐵道風景之一。</p>
          
            <div className="next-post-wrapper">
              <a href="#post-13" className="next-post-btn" onClick={(e) => {
                e.preventDefault();
                document.querySelector('#post-13').scrollIntoView({ behavior: 'smooth' });
              }}>前往下一篇 ⛩️</a>
            </div>
          </div>
                </ScrollAnimatedPost>
{/* Post: 0205京都府舞鶴市吉原入江、水無月神社 */}
        <ScrollAnimatedPost id="post-13" className="post-container" style={{ marginTop: 'var(--spacing-lg)' }}>
          <div className="post-carousel">
            <IGCarousel images={[
              '/gallery/0205京都府舞鶴市吉原入江、水無月神社/1.webp',
              '/gallery/0205京都府舞鶴市吉原入江、水無月神社/2.webp',
              '/gallery/0205京都府舞鶴市吉原入江、水無月神社/3.webp',
              '/gallery/0205京都府舞鶴市吉原入江、水無月神社/4.webp',
              '/gallery/0205京都府舞鶴市吉原入江、水無月神社/5.webp',
              '/gallery/0205京都府舞鶴市吉原入江、水無月神社/6.webp',
              '/gallery/0205京都府舞鶴市吉原入江、水無月神社/7.webp',
              '/gallery/0205京都府舞鶴市吉原入江、水無月神社/8.webp',
              '/gallery/0205京都府舞鶴市吉原入江、水無月神社/9.webp',
              '/gallery/0205京都府舞鶴市吉原入江、水無月神社/10.webp',
              '/gallery/0205京都府舞鶴市吉原入江、水無月神社/11.webp',
              '/gallery/0205京都府舞鶴市吉原入江、水無月神社/12.webp',
              '/gallery/0205京都府舞鶴市吉原入江、水無月神社/13.webp'
            ]} />
          </div>
          <div className="post-text">
            <h3 className="post-title">0205-D10.京都府舞鶴市吉元入江、水無月神社</h3>
            
            <p>走在吉元入江的街道上，感受著海風緩緩吹來，看著港灣裡的船隻輕輕晃動，才驚覺整條路上只有我一個人走著。</p>
            <p>那一刻格外愜意與寧靜，彷彿整座港町都放慢了腳步，而自己也只是順著這份節奏前行。</p>
            <p>吉元入江沒有多麼鮮明的建築與風景，只有普通的港町、漁船與日常生活。</p>
            <p>途中經過靜靜佇立在小巷中的水無月神社，水無月神社的主祭神為月夜見命，也就是日本神話中的月神。</p>
            <p>月夜見命是天照大神的弟弟，與須佐之男命並列為日本神話中重要的三貴子之一。祂象徵夜晚、月光、時間循環，與代表太陽與光明的天照大神形成日月對應的宇宙秩序。</p>
            <p>月亮自古就是漁民與航海者判斷潮汐與夜航方向的重要依據，因此月神往往被視為守護海上生活與時間節律的神明。</p>
          
            <div className="next-post-wrapper">
              <a href="#post-14" className="next-post-btn" onClick={(e) => {
                e.preventDefault();
                document.querySelector('#post-14').scrollIntoView({ behavior: 'smooth' });
              }}>前往下一篇 ⛩️</a>
            </div>
          </div>
                </ScrollAnimatedPost>
{/* Post: 0206福井縣三方上中郡若狹町熊川宿鯖街道 */}
        <ScrollAnimatedPost id="post-14" className="post-container" style={{ marginTop: 'var(--spacing-lg)' }}>
          <div className="post-carousel">
            <IGCarousel images={[
              '/gallery/0206福井縣三方上中郡若狹町熊川宿鯖街道/1.webp',
              '/gallery/0206福井縣三方上中郡若狹町熊川宿鯖街道/2.webp',
              '/gallery/0206福井縣三方上中郡若狹町熊川宿鯖街道/3.webp',
              '/gallery/0206福井縣三方上中郡若狹町熊川宿鯖街道/4.webp',
              '/gallery/0206福井縣三方上中郡若狹町熊川宿鯖街道/5.webp',
              '/gallery/0206福井縣三方上中郡若狹町熊川宿鯖街道/6.webp',
              '/gallery/0206福井縣三方上中郡若狹町熊川宿鯖街道/7.webp',
              '/gallery/0206福井縣三方上中郡若狹町熊川宿鯖街道/8.webp',
              '/gallery/0206福井縣三方上中郡若狹町熊川宿鯖街道/9.webp',
              '/gallery/0206福井縣三方上中郡若狹町熊川宿鯖街道/10.webp',
              '/gallery/0206福井縣三方上中郡若狹町熊川宿鯖街道/11.webp',
              '/gallery/0206福井縣三方上中郡若狹町熊川宿鯖街道/12.webp',
              '/gallery/0206福井縣三方上中郡若狹町熊川宿鯖街道/13.webp',
              '/gallery/0206福井縣三方上中郡若狹町熊川宿鯖街道/14.webp',
              '/gallery/0206福井縣三方上中郡若狹町熊川宿鯖街道/15.webp',
              '/gallery/0206福井縣三方上中郡若狹町熊川宿鯖街道/16.webp',
              '/gallery/0206福井縣三方上中郡若狹町熊川宿鯖街道/17.webp',
              '/gallery/0206福井縣三方上中郡若狹町熊川宿鯖街道/18.webp',
              '/gallery/0206福井縣三方上中郡若狹町熊川宿鯖街道/19.webp',
              '/gallery/0206福井縣三方上中郡若狹町熊川宿鯖街道/20.webp'
            ]} />
          </div>
          <div className="post-text">
            <h3 className="post-title">0206-D11.福井縣三方上中郡若狹町熊川宿鯖街道</h3>
            
            <p>我造訪的那天，是一場雪後的日子。</p>
            <p>街道兩側屋簷下仍堆著厚厚的積雪，而天空卻下著傾盆的大雨。</p>
            <p>整條路沒有行人，只有大雨、木造町屋、覆雪的屋瓦、還有靜靜延伸的古道。</p>
            <p>熊川宿是昔日著名「鯖街道」上的重要宿場町。鯖街道是連結若狹灣與京都的一系列古道，沿途負責將日本海捕獲的鯖魚等海產運送到京都。因為運輸量極大，「鯖」幾乎成了這條路最具代表性的象徵。</p>
            <p>這條古道的終點正是京都市。</p>
            <p>另外還有一件值得一提的事。</p>
            <p>在冷藏技術尚未發達的時代，漁民會在若狹灣捕撈後立刻鹽漬鯖魚，再由人力、馬匹運往京都。而在經過一整天的路程之後，鹹味正好滲入魚肉，因此也形成京都料理中特有的「若狹物」風味。</p>
            <p>位於中途要衝的熊川宿，便因此繁榮起來。商人、挑夫與旅人都會在此停留休息、補給與交易，使這座小鎮逐漸形成完整的宿場町。今日仍能看見沿街保存良好的江戶時代町屋與水路景觀，街道格局幾乎維持著數百年前的樣貌。</p>
          
            <div className="next-post-wrapper">
              <a href="#post-15" className="next-post-btn" onClick={(e) => {
                e.preventDefault();
                document.querySelector('#post-15').scrollIntoView({ behavior: 'smooth' });
              }}>前往下一篇 ⛩️</a>
            </div>
          </div>
                </ScrollAnimatedPost>
{/* Post: 0206福井縣小濱市若狹姬神社 */}
        <ScrollAnimatedPost id="post-15" className="post-container" style={{ marginTop: 'var(--spacing-lg)' }}>
          <div className="post-carousel">
            <IGCarousel images={[
              '/gallery/0206福井縣小濱市若狹姬神社/1.webp',
              '/gallery/0206福井縣小濱市若狹姬神社/2.webp',
              '/gallery/0206福井縣小濱市若狹姬神社/3.webp',
              '/gallery/0206福井縣小濱市若狹姬神社/4.webp',
              '/gallery/0206福井縣小濱市若狹姬神社/5.webp',
              '/gallery/0206福井縣小濱市若狹姬神社/6.webp',
              '/gallery/0206福井縣小濱市若狹姬神社/7.webp',
              '/gallery/0206福井縣小濱市若狹姬神社/8.webp',
              '/gallery/0206福井縣小濱市若狹姬神社/9.webp',
              '/gallery/0206福井縣小濱市若狹姬神社/10.webp',
              '/gallery/0206福井縣小濱市若狹姬神社/11.webp',
              '/gallery/0206福井縣小濱市若狹姬神社/12.webp',
              '/gallery/0206福井縣小濱市若狹姬神社/13.webp',
              '/gallery/0206福井縣小濱市若狹姬神社/14.webp',
              '/gallery/0206福井縣小濱市若狹姬神社/15.webp',
              '/gallery/0206福井縣小濱市若狹姬神社/16.webp',
              '/gallery/0206福井縣小濱市若狹姬神社/17.webp'
            ]} />
          </div>
          <div className="post-text">
            <h3 className="post-title">0206-D11.福井縣小濱市若狹姬神社</h3>
            
            <p>前往若狹姬神社的巴士起站是小濱站。站外高高掛著一條醒目的布條，上頭寫著期盼儘早讓北陸新幹線自2024年啟用的敦賀站延伸至小濱。</p>
            <p>若狹姬神社位處在地社區之中。街道安靜，依舊看不見多少人在外頭走動。</p>
            <p>我其實很喜歡，也很享受這樣獨自佔有清幽的狀態。</p>
            <p>心裡偶有孤獨感，但也正因沒有喧囂，才能把注意力放回自己身上。</p>
            <p>有些情緒在安靜之中被看見、被放大，也被理解。</p>
            <p>感受常常是矛盾的，就像自我本身一樣。</p>
            <p>總有某一部分的自己，在與另一部分的我對抗著。</p>
            <p>若狹姬神社是若狹國一宮「下社」，與山中的若狹彥神社上社共同構成若狹國最重要的信仰。</p>
            <p>主祭神為豐玉姬命，豐玉姬命是海神之女，與火遠理命結為夫妻，因此被視為海與生命的守護神，象徵著豐饒與誕生的力量。</p>
            <p>若狹姬神社位於平地聚落，是人們最容易前來參拜的社殿，而位於山中的若狹彥神社則代表更古老的山岳信仰。</p>
            <p>這樣「山上神、山下社」的配置，正是日本古代神社常見的信仰形式。</p>
            <p>在若狹自古便有一句話： 「先參若狹姬，再上若狹彥。」</p>
            <p>這不只是參拜順序，也象徵著先在人間的土地上向神祈願，再走向更高處的神域。</p>
          
            <div className="next-post-wrapper">
              <a href="#post-16" className="next-post-btn" onClick={(e) => {
                e.preventDefault();
                document.querySelector('#post-16').scrollIntoView({ behavior: 'smooth' });
              }}>前往下一篇 ⛩️</a>
            </div>
          </div>
                </ScrollAnimatedPost>
{/* Post: 0207京都府京都市賀茂別雷神社 */}
        <ScrollAnimatedPost id="post-16" className="post-container" style={{ marginTop: 'var(--spacing-lg)' }}>
          <div className="post-carousel">
            <IGCarousel images={[
              '/gallery/0207京都府京都市賀茂別雷神社/1.webp',
              '/gallery/0207京都府京都市賀茂別雷神社/2.webp',
              '/gallery/0207京都府京都市賀茂別雷神社/3.webp',
              '/gallery/0207京都府京都市賀茂別雷神社/4.webp',
              '/gallery/0207京都府京都市賀茂別雷神社/5.webp',
              '/gallery/0207京都府京都市賀茂別雷神社/6.webp',
              '/gallery/0207京都府京都市賀茂別雷神社/7.webp'
            ]} />
          </div>
          <div className="post-text">
            <h3 className="post-title">0207-D12.京都府京都市賀茂別雷神社</h3>
            
            <p>搭乘巴士前往神社的途中，車子沿著鴨川緩緩前行。河岸兩側聚集著許多人，有人散步、有人聊天，也有人只是坐著曬太陽。每個人都沉浸在各自的時光裡。</p>
            <p>鳥居前有一位信徒虔誠地祈禱了很久。從旁看去，他額頭滿是汗水，衣服也濕透了。或許是剛運動完，因此沒有踏入神域，只在鳥居外靜靜祈願。</p>
            <p>那一刻讓我有些感觸，在這趟旅程當中，我常感受到日本社會中一種「不願為他人帶來困擾」的氛圍。也許是出於尊重，也或許是一種默契。</p>
            <p>賀茂別雷神社通稱「上賀茂神社」，是京都最古老的神社之一，也是山城國的一宮。神社主祭神為賀茂別雷大神，象徵雷電與天空的力量。古人相信雷電帶來雨水，而雨水孕育農作與生命，因此這位神祇也被視為掌管自然循環的重要存在。</p>
            <p>神社信仰與賀茂御祖神社密切相關。相傳賀茂別雷大神誕生於賀茂川上游的神山，而下鴨神社所祭祀的神祇則被視為其祖神與母神，兩社共同構成古老的賀茂信仰體系。</p>
            <p>境內最具代表性的景象，是兩座由細砂堆起的圓錐形砂山「立砂」，象徵神山降臨的依代。每年五月舉行的葵祭，由上賀茂神社與下鴨神社共同舉行，也是京都延續千年的古老祭典之一。</p>
          
            <div className="next-post-wrapper">
              <a href="#post-17" className="next-post-btn" onClick={(e) => {
                e.preventDefault();
                document.querySelector('#post-17').scrollIntoView({ behavior: 'smooth' });
              }}>前往下一篇 ⛩️</a>
            </div>
          </div>
                </ScrollAnimatedPost>
{/* Post: 0207京都府京都市賀茂御祖神社 */}
        <ScrollAnimatedPost id="post-17" className="post-container" style={{ marginTop: 'var(--spacing-lg)' }}>
          <div className="post-carousel">
            <IGCarousel images={[
              '/gallery/0207京都府京都市賀茂御祖神社/1.webp',
              '/gallery/0207京都府京都市賀茂御祖神社/2.webp',
              '/gallery/0207京都府京都市賀茂御祖神社/3.webp',
              '/gallery/0207京都府京都市賀茂御祖神社/4.webp',
              '/gallery/0207京都府京都市賀茂御祖神社/5.webp',
              '/gallery/0207京都府京都市賀茂御祖神社/6.webp'
            ]} />
          </div>
          <div className="post-text">
            <h3 className="post-title">0207-D12.京都府京都市左京區賀茂御祖神社</h3>
            
            <p>相較於賀茂別雷神社的寧靜，這裡的人潮可說是人山人海。參拜的信徒與授與所前排隊的人群綿延不絕，隊伍甚至蜿蜒到遠處的參道之中。</p>
            <p>也因此，這裡成了我這趟旅程中唯一快速離開的神社。</p>
            <p>當人群過多時，我總會不自覺想回到更安靜的地方。</p>
            <p>賀茂御祖神社通稱「下鴨神社」，與上賀茂神社共同構成京都最古老的「賀茂社」信仰體系。神社創建年代極為久遠，據說在京都建都之前便已存在，是山城國的重要古社之一。</p>
            <p>主祭神為賀茂建角身命與玉依姬命。在神話中，賀茂建角身命被視為引導與守護之神，而玉依姬命則是賀茂別雷大神的母神，因此下鴨神社也被視為賀茂神族祖神的所在地。</p>
            <p>神社坐落於廣大的糺之森之中。這片森林被認為是自古保留下來的原生林之一，高大的樹木覆蓋整片神域，使空間帶著一種與城市截然不同的沉靜氣息。</p>
            <p>每年五月舉行的葵祭，正是由上賀茂神社與下鴨神社共同主持。這場祭典源於古代祈求風調雨順與五穀豐收的儀式，如今已成為京都最具代表性的傳統祭典之一。</p>
          
            <div className="next-post-wrapper">
              <a href="#post-18" className="next-post-btn" onClick={(e) => {
                e.preventDefault();
                document.querySelector('#post-18').scrollIntoView({ behavior: 'smooth' });
              }}>前往下一篇 ⛩️</a>
            </div>
          </div>
                </ScrollAnimatedPost>
{/* Post: 0208京都府京都市東福寺 */}
        <ScrollAnimatedPost id="post-18" className="post-container" style={{ marginTop: 'var(--spacing-lg)' }}>
          <div className="post-carousel">
            <IGCarousel images={[
              '/gallery/0208京都府京都市東福寺/1.webp',
              '/gallery/0208京都府京都市東福寺/2.webp',
              '/gallery/0208京都府京都市東福寺/3.webp',
              '/gallery/0208京都府京都市東福寺/4.webp',
              '/gallery/0208京都府京都市東福寺/5.webp',
              '/gallery/0208京都府京都市東福寺/6.webp',
              '/gallery/0208京都府京都市東福寺/7.webp',
              '/gallery/0208京都府京都市東福寺/8.webp',
              '/gallery/0208京都府京都市東福寺/9.webp',
              '/gallery/0208京都府京都市東福寺/10.webp',
              '/gallery/0208京都府京都市東福寺/11.webp',
              '/gallery/0208京都府京都市東福寺/12.webp'
            ]} />
          </div>
          <div className="post-text">
            <h3 className="post-title">0208-D13.京都府京都市 東福寺</h3>
            
            <p>住在京都的兩晚，住宿地點剛好只離東福寺一個街區。前一晚氣溫驟降，躺在榻榻米的房間裡，能清楚感覺到寒氣從四面八方慢慢逼近。</p>
            <p>隔天清晨果然迎來訪日以來的第一場雪。與山陰地區那些早已堆積成牆的殘雪不同，這一次是真正的大雪紛飛。雪花在空中旋轉飄落，整座寺院很快被白色覆蓋。此行原本就是為了看雪而來，看著寺院景色被雪完全佔滿，讓我打從心底地讚嘆。</p>
            <p>此刻雖然大雪狂舞，但終究會靜靜落下。</p>
            <p>東福寺創建於1236年鎌倉時代，由九條道家發願建立，並邀請宋代高僧圓爾開山。寺名「東福」取自東大寺與興福寺各一字，寓意建立能與兩寺並列的大寺院。</p>
            <p>作為臨濟宗東福寺派的大本山，寺院規模宏大。其中最著名的是建於室町時代、被列為國寶的東福寺三門，也是日本現存最大的禪寺山門之一。</p>
          
            <div className="next-post-wrapper">
              <a href="#post-19" className="next-post-btn" onClick={(e) => {
                e.preventDefault();
                document.querySelector('#post-19').scrollIntoView({ behavior: 'smooth' });
              }}>前往下一篇 ⛩️</a>
            </div>
          </div>
                </ScrollAnimatedPost>
{/* Post: 0208京都府八幡市石清水八幡宮 */}
        <ScrollAnimatedPost id="post-19" className="post-container" style={{ marginTop: 'var(--spacing-lg)' }}>
          <div className="post-carousel">
            <IGCarousel images={[
              '/gallery/0208京都府八幡市石清水八幡宮/1.webp',
              '/gallery/0208京都府八幡市石清水八幡宮/2.webp',
              '/gallery/0208京都府八幡市石清水八幡宮/3.webp',
              '/gallery/0208京都府八幡市石清水八幡宮/4.webp',
              '/gallery/0208京都府八幡市石清水八幡宮/5.webp',
              '/gallery/0208京都府八幡市石清水八幡宮/6.webp',
              '/gallery/0208京都府八幡市石清水八幡宮/7.webp',
              '/gallery/0208京都府八幡市石清水八幡宮/8.webp',
              '/gallery/0208京都府八幡市石清水八幡宮/9.webp',
              '/gallery/0208京都府八幡市石清水八幡宮/10.webp',
              '/gallery/0208京都府八幡市石清水八幡宮/11.webp',
              '/gallery/0208京都府八幡市石清水八幡宮/12.webp',
              '/gallery/0208京都府八幡市石清水八幡宮/13.webp',
              '/gallery/0208京都府八幡市石清水八幡宮/14.webp',
              '/gallery/0208京都府八幡市石清水八幡宮/15.webp',
              '/gallery/0208京都府八幡市石清水八幡宮/16.webp',
              '/gallery/0208京都府八幡市石清水八幡宮/17.webp',
              '/gallery/0208京都府八幡市石清水八幡宮/18.webp',
              '/gallery/0208京都府八幡市石清水八幡宮/19.webp',
              '/gallery/0208京都府八幡市石清水八幡宮/20.webp'
            ]} />
          </div>
          <div className="post-text">
            <h3 className="post-title">0208-D13.京都府八幡市石清水八幡宮</h3>
            
            <p>錯估了網路資訊，以為能趕在最後一刻完成參拜，沒想到冬季神社在16:00便結束開放，只能在門外止步，心裡難免感到惋惜。</p>
            <p>或許也正因如此，此時的男山幾乎已經沒有參拜者。傍晚的山林只剩下微暗的天空與靜靜的樹影，像是獨自走進整座森林神域，安靜地感受那份只屬於此地的清幽。</p>
            <p>這一天從建部大社離開後，搭乘湖西線返回京都，再轉往東福寺方向，最後接著搭上京阪電車前往八幡。雖然沒有第一天那種從大阪一路跨越加茂、龜山、多氣到伊勢，或是山陰地區米子、倉吉、鳥取、濱坂、城崎溫泉一路接到西舞鶴那樣緊湊的銜接，但只要錯過一班車，整個計畫就會一蹋糊塗，仍然讓我一路捏著冷汗。</p>
            <p>石清水八幡宮創建於西元859年，是日本最重要的八幡神社之一。主祭神為應神天皇，並與比賣大神、神功皇后一同祭祀，構成典型的八幡信仰體系。</p>
            <p>自平安時代以來，石清水八幡宮與宇佐神宮、以及鎌倉的鶴岡八幡宮並列為日本八幡信仰的重要中心。</p>
            <p>神社所在的男山可俯瞰木津川、宇治川與桂川三川匯流之地，自古便是京都南方的交通與戰略要衝。</p>
            <p>也因此，這座神社被視為守護京都「裏鬼門」的重要神域。</p>
          
            <div className="next-post-wrapper">
              <a href="#post-20" className="next-post-btn" onClick={(e) => {
                e.preventDefault();
                document.querySelector('#post-20').scrollIntoView({ behavior: 'smooth' });
              }}>前往下一篇 ⛩️</a>
            </div>
          </div>
                </ScrollAnimatedPost>
{/* Post: 0209兵庫縣神戶市湊川神社 */}
        <ScrollAnimatedPost id="post-20" className="post-container" style={{ marginTop: 'var(--spacing-lg)' }}>
          <div className="post-carousel">
            <IGCarousel images={[
              '/gallery/0209兵庫縣神戶市湊川神社/1.webp',
              '/gallery/0209兵庫縣神戶市湊川神社/2.webp',
              '/gallery/0209兵庫縣神戶市湊川神社/3.webp',
              '/gallery/0209兵庫縣神戶市湊川神社/4.webp',
              '/gallery/0209兵庫縣神戶市湊川神社/5.webp'
            ]} />
          </div>
          <div className="post-text">
            <h3 className="post-title">0209-D14.兵庫縣神戶市湊川神社</h3>
            
            <p>在神戶站下車時，正好遇上車站大規模整建工程。看著站內展示的未來意象圖，整體規模相當宏大，或許再過幾年，這裡會成為一座更加壯觀、也更具現代感的城市門戶。</p>
            <p>抵達湊川神社時，恰巧有一輛載著老伯伯與老奶奶的參拜團巴士停在門口。大家依序下車、整理衣物，再慢慢往神社走去。那一瞬間忽然感到有些親切，彷彿看見家鄉的進香團一樣，覺得可愛又溫暖。</p>
            <p>走入境內後，神社整體空間顯得格外明亮。社殿與周圍建築的線條俐落，建材也帶著些許現代感，與許多深山古社的氣氛很不一樣。或許正因如此，這裡讓人隱約感受到一種屬於神戶城市的風格，既整齊又開放，帶著港都特有的氣質。</p>
            <p>湊川神社建立於明治時代，是為了紀念南北朝時代名將楠木正成。</p>
            <p>1336年，他在湊川之戰中為守護後醍醐天皇而戰，最終在此地戰死，因此楠木正成在日本文化中常被視為忠誠與信念的象徵。明治政府在其殉節之地建立神社，並將他奉為神明祭祀。</p>
          
            <div className="next-post-wrapper">
              <a href="#post-21" className="next-post-btn" onClick={(e) => {
                e.preventDefault();
                document.querySelector('#post-21').scrollIntoView({ behavior: 'smooth' });
              }}>前往下一篇 ⛩️</a>
            </div>
          </div>
                </ScrollAnimatedPost>
{/* Post: 0209兵庫縣神戶市生田神社 */}
        <ScrollAnimatedPost id="post-21" className="post-container" style={{ marginTop: 'var(--spacing-lg)' }}>
          <div className="post-carousel">
            <IGCarousel images={[
              '/gallery/0209兵庫縣神戶市生田神社/1.webp',
              '/gallery/0209兵庫縣神戶市生田神社/2.webp',
              '/gallery/0209兵庫縣神戶市生田神社/3.webp',
              '/gallery/0209兵庫縣神戶市生田神社/4.webp',
              '/gallery/0209兵庫縣神戶市生田神社/5.webp'
            ]} />
          </div>
          <div className="post-text">
            <h3 className="post-title">0209-D14.兵庫縣神戶市生田神社</h3>
            
            <p>走往生田神社的路上，最讓我印象深刻的，反而不是神社本身，而是沿途飄散的燒肉香氣，以及旅程逐漸接近尾聲時，那份難以言喻的惆悵。</p>
            <p>離開日常已經一段時間，心中卻開始浮現一種微妙的拉扯，既想繼續停留在旅途中，延長這份自由與流動的感受；又隱約渴望回到熟悉的地方，好好安頓自己。這樣的矛盾，在終點將近時變得格外清晰，也讓人更敏銳地感受到時間正在推著一切前行。</p>
            <p>回望這段從1月26日展開的旅程，看見了許多嚮往已久的建築，走進山林，也來到海港，在不同的場域之中感受信仰與自然交織的力量。也曾在長途列車上，靜靜看著窗外流動的風景，讓移動本身成為旅行的一部分。那些片刻，如今回想起來，都帶著一種溫柔而真實的重量。明明還有兩天時間，心裡卻已經開始捨不得。</p>
            <p>生田神社相傳創建於西元201年，由神功皇后所建，主祭稚日女尊，象徵生命與再生的力量。「生田」之名，本就蘊含孕育萬物之意，也與神戶這座城市的起源緊密相連。</p>
            <p>或許，在旅程真正結束之前，我需要開始學習，如何在仍身處其中時，好好的與它告別。</p>
          
            <div className="next-post-wrapper">
              <a href="#post-22" className="next-post-btn" onClick={(e) => {
                e.preventDefault();
                document.querySelector('#post-22').scrollIntoView({ behavior: 'smooth' });
              }}>前往下一篇 ⛩️</a>
            </div>
          </div>
                </ScrollAnimatedPost>
{/* Post: 0209兵庫縣西宮市西宮神社 */}
        <ScrollAnimatedPost id="post-22" className="post-container" style={{ marginTop: 'var(--spacing-lg)' }}>
          <div className="post-carousel">
            <IGCarousel images={[
              '/gallery/0209兵庫縣西宮市西宮神社/1.webp',
              '/gallery/0209兵庫縣西宮市西宮神社/2.webp',
              '/gallery/0209兵庫縣西宮市西宮神社/3.webp',
              '/gallery/0209兵庫縣西宮市西宮神社/4.webp',
              '/gallery/0209兵庫縣西宮市西宮神社/5.webp',
              '/gallery/0209兵庫縣西宮市西宮神社/6.webp',
              '/gallery/0209兵庫縣西宮市西宮神社/7.webp',
              '/gallery/0209兵庫縣西宮市西宮神社/8.webp',
              '/gallery/0209兵庫縣西宮市西宮神社/9.webp'
            ]} />
          </div>
          <div className="post-text">
            <h3 className="post-title">0209-D14.兵庫縣西宮市西宮神社</h3>
            
            <p>西宮神社附近有一間中華料理店。評論裡有人說，若沒有來這裡吃上一頓，就像沒有真正走過西宮神社。</p>
            <p>飢腸轆轆的我，獨自走進店裡，點了拉麵與炒飯。</p>
            <p>炒飯的成色，是我記憶中熟悉、甚至有些想念的模樣；只是入口之後才發現，明明相似，卻怎麼也無法與記憶裡的味道連結。</p>
            <p>那一刻，我放下湯匙，心裡也浮現一個念頭： 「該把它吃完嗎？」</p>
            <p>還是禮貌地點點頭，安靜地轉身離開？</p>
            <p>有些期待會落空，有些味道也回不到曾經的記憶裡。</p>
            <p>西宮神社是日本全國惠比須神社系統的總本社，被視為祈求商業繁盛、漁業豐收與財運提升的信仰中心。</p>
            <p>主祭神為惠比須大神（事代主神系統），也是七福神之中唯一被視為日本本土起源的神祇。</p>
            <p>若與美保神社相比，兩者的信仰角色也呈現出有趣的對照。</p>
            <p>美保神社更接近「神話原型的惠比須」為神話源頭；而西宮神社則像是「現實世界中的惠比須」，象徵信仰在社會與商業之中逐漸擴散後的實務核心。</p>
            <p>值得一提的是每年1月10日舉行的開門神事・福男選び。</p>
            <p>參拜者們會全力衝向本殿爭奪「福男」之位，那樣的畫面某種程度上，也和我們過年時搶頭香的激烈程度不相上下。</p>
          
            <div className="next-post-wrapper">
              <a href="#post-23" className="next-post-btn" onClick={(e) => {
                e.preventDefault();
                document.querySelector('#post-23').scrollIntoView({ behavior: 'smooth' });
              }}>前往下一篇 ⛩️</a>
            </div>
          </div>
                </ScrollAnimatedPost>
{/* Post: 0209大阪府堺市大鳥大社 */}
        <ScrollAnimatedPost id="post-23" className="post-container" style={{ marginTop: 'var(--spacing-lg)' }}>
          <div className="post-carousel">
            <IGCarousel images={[
              '/gallery/0209大阪府堺市大鳥大社/1.webp',
              '/gallery/0209大阪府堺市大鳥大社/2.webp',
              '/gallery/0209大阪府堺市大鳥大社/3.webp',
              '/gallery/0209大阪府堺市大鳥大社/4.webp',
              '/gallery/0209大阪府堺市大鳥大社/5.webp'
            ]} />
          </div>
          <div className="post-text">
            <h3 className="post-title">0209-D14.大阪府堺市大鳥大社</h3>
            
            <p>前往神社的途中，搭上了擁有百年歷史的阪堺電車。</p>
            <p>此時放學時段小學生們陸續上車。小女孩專注地讀著漫畫，小男生玩著與我童年相同的手指加法遊戲；再年長一些的女孩，則開始在意起周遭的目光，神情略顯拘謹，卻也看得出細心整理過的模樣。這些再平常不過的日常，在旅途中看來卻格外有趣，也讓人不自覺多停留幾分目光。</p>
            <p>電車上的畫面悄悄鑽進記憶裡，成為旅途之中另一種溫柔光景。</p>
            <p>大鳥大社是和泉國一宮，也是日本各地大鳥神社的總本社之一。主祭神為日本武尊，因此長久以來被視為象徵武勇、開拓與守護國土的重要神社。</p>
            <p>傳說中，日本武尊遠征東國、平定各地後，其靈魂化為白鳥飛向天際。「大鳥」之名，正象徵著這段神話中神靈化為鳥、升天守護大地的意象。</p>
            <p>神社的歷史與古代和泉地區發展密切相關。此地為通往紀伊與瀨戶內海的重要通道，往來頻繁，也使大鳥大社成為守護交通與土地的信仰中心。</p>
            <p>建築上最具特色的是本殿的「大鳥造」，這是一種古老而簡潔的神社樣式，被認為保留了早期神道建築的原始形式。</p>
          
            <div className="next-post-wrapper">
              <a href="#post-24" className="next-post-btn" onClick={(e) => {
                e.preventDefault();
                document.querySelector('#post-24').scrollIntoView({ behavior: 'smooth' });
              }}>前往下一篇 ⛩️</a>
            </div>
          </div>
                </ScrollAnimatedPost>
{/* Post: 0209大阪府大阪市住吉大社 */}
        <ScrollAnimatedPost id="post-24" className="post-container" style={{ marginTop: 'var(--spacing-lg)' }}>
          <div className="post-carousel">
            <IGCarousel images={[
              '/gallery/0209大阪府大阪市住吉大社/1.webp',
              '/gallery/0209大阪府大阪市住吉大社/2.webp',
              '/gallery/0209大阪府大阪市住吉大社/3.webp',
              '/gallery/0209大阪府大阪市住吉大社/4.webp',
              '/gallery/0209大阪府大阪市住吉大社/5.webp',
              '/gallery/0209大阪府大阪市住吉大社/6.webp',
              '/gallery/0209大阪府大阪市住吉大社/7.webp',
              '/gallery/0209大阪府大阪市住吉大社/8.webp',
              '/gallery/0209大阪府大阪市住吉大社/9.webp',
              '/gallery/0209大阪府大阪市住吉大社/10.webp',
              '/gallery/0209大阪府大阪市住吉大社/11.webp',
              '/gallery/0209大阪府大阪市住吉大社/12.webp',
              '/gallery/0209大阪府大阪市住吉大社/13.webp',
              '/gallery/0209大阪府大阪市住吉大社/14.webp',
              '/gallery/0209大阪府大阪市住吉大社/15.webp',
              '/gallery/0209大阪府大阪市住吉大社/16.webp',
              '/gallery/0209大阪府大阪市住吉大社/17.webp',
              '/gallery/0209大阪府大阪市住吉大社/18.webp',
              '/gallery/0209大阪府大阪市住吉大社/19.webp'
            ]} />
          </div>
          <div className="post-text">
            <h3 className="post-title">0209-D14.大阪府大阪市住吉大社</h3>
            
            <p>住吉大社隱身在民宅之間，初訪時甚至一度走錯到其他偏殿。</p>
            <p>路面電車的車站、鐵軌、馬路與住宅彼此交錯，日常與移動自然地重疊在同一個空間裡，讓我不知不覺沉浸在「這屬於日本的風景」之中。</p>
            <p>走入境內，參拜的人潮明顯比先前造訪的大鳥大社更多。人群之中，碰巧遇見同樣來拍攝建築的攝影愛好者，彼此對望時輕輕一笑，沒有言語，卻有種旅途中才會出現的默契。</p>
            <p>住吉大社創建於西元3世紀，相傳由神功皇后所建，是日本最古老的神社之一，也是全國住吉神社的總本社。主祀的住吉三神，自古以來被視為守護航海與交通的神明。古代遣唐使啟程前，常會特地前來祈求風平浪靜與旅途平安，使這裡成為與「出發」與「守護」緊密相連的信仰之地。</p>
            <p>在這空間中，有一項特別的祈願方式—「五大力石守」。參拜者需親自從石堆中尋找刻有「五」、「大」、「力」的三顆小石頭，放入御守袋中，成為專屬於自己的守護。而這三個字分別象徵體力、智力、財力、福力與壽力，被認為能帶來全面的加持。</p>
          
            <div className="next-post-wrapper">
              <a href="#post-25" className="next-post-btn" onClick={(e) => {
                e.preventDefault();
                document.querySelector('#post-25').scrollIntoView({ behavior: 'smooth' });
              }}>前往下一篇 ⛩️</a>
            </div>
          </div>
                </ScrollAnimatedPost>
{/* Post: 0210奈良県大和高田市天神神社 */}
        <ScrollAnimatedPost id="post-25" className="post-container" style={{ marginTop: 'var(--spacing-lg)' }}>
          <div className="post-carousel">
            <IGCarousel images={[
              '/gallery/0210奈良県大和高田市天神神社/1.webp',
              '/gallery/0210奈良県大和高田市天神神社/2.webp',
              '/gallery/0210奈良県大和高田市天神神社/3.webp',
              '/gallery/0210奈良県大和高田市天神神社/4.webp',
              '/gallery/0210奈良県大和高田市天神神社/5.webp',
              '/gallery/0210奈良県大和高田市天神神社/6.webp',
              '/gallery/0210奈良県大和高田市天神神社/7.webp'
            ]} />
          </div>
          <div className="post-text">
            <h3 className="post-title">0210-D15.奈良県大和高田市天神神社</h3>
            
            <p>前往大神神社的途中，在高田站轉車時，一邊確認列車資訊，一邊卻眼睜睜看著班次在眼前駛離。也因此，在等待下一班車的空檔裡，意外多出了一個小時，得以慢慢走進車站周邊的日常風景。</p>
            <p>高田站一帶，是典型的日本住宅與公寓混合的社區街景。或許是時段的關係，街道顯得格外安靜，幾乎沒有行人。就在這樣靜謐的空氣中，一座神社悄然佇立在生活的一角。</p>
            <p>大和高田自古位於奈良盆地西側，鄰近通往大阪平原的交通路線，亦與古代「橫大路」等幹道相接，是連結大和與河內的重要通行節點。這樣的地理位置，使此地在過去成為人流往來與物資交流的據點，也逐漸發展為居民聚集的生活區域。</p>
            <p>此處主要祭祀的是學問之神—菅原道真。他生於平安時代，以學識與才華聞名，過世後被奉為「天神」，成為日本各地天滿宮與天神社共同信仰的核心。</p>
            <p>相較於太宰府天滿宮或北野天滿宮這類規模宏大的天神信仰中心，這座位於奈良大和高田的天神神社，更像是守護在地的存在。</p>
            <p>這一段因錯過列車而多出來的時間，沒有目的地，卻意外走進了一種更貼近土地的風景。或許正是這樣的片刻，讓這趟旅途變得更加真實、溫柔。</p>
          
            <div className="next-post-wrapper">
              <a href="#post-26" className="next-post-btn" onClick={(e) => {
                e.preventDefault();
                document.querySelector('#post-26').scrollIntoView({ behavior: 'smooth' });
              }}>前往下一篇 ⛩️</a>
            </div>
          </div>
                </ScrollAnimatedPost>
{/* Post: 0210奈良縣櫻井市大神神社 */}
        <ScrollAnimatedPost id="post-26" className="post-container" style={{ marginTop: 'var(--spacing-lg)' }}>
          <div className="post-carousel">
            <IGCarousel images={[
              '/gallery/0210奈良縣櫻井市大神神社/1.webp',
              '/gallery/0210奈良縣櫻井市大神神社/2.webp',
              '/gallery/0210奈良縣櫻井市大神神社/3.webp',
              '/gallery/0210奈良縣櫻井市大神神社/4.webp',
              '/gallery/0210奈良縣櫻井市大神神社/5.webp',
              '/gallery/0210奈良縣櫻井市大神神社/6.webp',
              '/gallery/0210奈良縣櫻井市大神神社/7.webp',
              '/gallery/0210奈良縣櫻井市大神神社/8.webp',
              '/gallery/0210奈良縣櫻井市大神神社/9.webp',
              '/gallery/0210奈良縣櫻井市大神神社/10.webp',
              '/gallery/0210奈良縣櫻井市大神神社/11.webp',
              '/gallery/0210奈良縣櫻井市大神神社/12.webp',
              '/gallery/0210奈良縣櫻井市大神神社/13.webp',
              '/gallery/0210奈良縣櫻井市大神神社/14.webp',
              '/gallery/0210奈良縣櫻井市大神神社/15.webp',
              '/gallery/0210奈良縣櫻井市大神神社/16.webp'
            ]} />
          </div>
          <div className="post-text">
            <h3 className="post-title">0210-D15.奈良縣櫻井市大神神社</h3>
            
            <p>大神神社一帶，以森林步道串連起周邊不同性質的神社與祭祀空間。行走其間，樹影交錯、光線緩慢流動，整個人彷彿被包覆在一層看不見的寧靜之中。那種難以言喻的平穩與安定，讓人不自覺放慢腳步，甚至有些熟悉—就像站在山頭稜線時的狀態：既與世界保持距離，卻又真切地置身其中。</p>
            <p>走入境內，會發現這裡的信仰呈現出一種極為原初而純粹的樣貌。沒有顯眼的主殿建築，視線自然被引向後方靜靜矗立 的三輪山，那就是神體所在。</p>
            <p>大神神社被認為是日本最古老的神社之一，主祀大物主大神，與國土的開拓、農耕與生命的繁盛息息相關。在神道的觀念中，「神」未必需要依附於具體的建築，而是存在於自然萬物之中。也因此，這裡採用「無本殿」的形式，直接以山為神，保留了最接近自然崇拜的信仰樣態。</p>
          
            <div className="next-post-wrapper">
              <a href="#post-27" className="next-post-btn" onClick={(e) => {
                e.preventDefault();
                document.querySelector('#post-27').scrollIntoView({ behavior: 'smooth' });
              }}>前往下一篇 ⛩️</a>
            </div>
          </div>
                </ScrollAnimatedPost>
{/* Post: 0210奈良縣櫻井市惠比須神社 */}
        <ScrollAnimatedPost id="post-27" className="post-container" style={{ marginTop: 'var(--spacing-lg)' }}>
          <div className="post-carousel">
            <IGCarousel images={[
              '/gallery/0210奈良縣櫻井市惠比須神社/1.webp',
              '/gallery/0210奈良縣櫻井市惠比須神社/2.webp',
              '/gallery/0210奈良縣櫻井市惠比須神社/3.webp'
            ]} />
          </div>
          <div className="post-text">
            <h3 className="post-title">0210-D15.奈良縣櫻井市惠比須神社</h3>
            
            <p>櫻井的惠比須神社靜靜佇立在住宅巷弄之中，佔地不大，卻能明顯感受到長久以來被在地居民珍視與信奉的痕跡。小巧玲瓏的空間裡，突顯出那份歷史沉積後的莊重氣息，讓我不自覺駐足停留。</p>
            <p>走入其中，可以感受到一種貼近日常、帶著人情味的氛圍，多了一份與生活緊密相連的溫度，是社區的一部分，也是一種日常的依靠。</p>
            <p>此處主要祭祀的是七福神之一的惠比須神，被視為掌管商業繁盛、漁業豐收與財運的神明，與西宮神社相同。</p>
            <p>祂常被描繪為手持釣竿、懷抱鯛魚的形象，象徵收穫與滿足，也因此深受商人與生意人的信仰。</p>
          
            <div className="next-post-wrapper">
              <a href="#post-28" className="next-post-btn" onClick={(e) => {
                e.preventDefault();
                document.querySelector('#post-28').scrollIntoView({ behavior: 'smooth' });
              }}>前往下一篇 ⛩️</a>
            </div>
          </div>
                </ScrollAnimatedPost>
{/* Post: 0210奈良縣櫻井市狹井坐大神荒魂神社、若宮社 */}
        <ScrollAnimatedPost id="post-28" className="post-container" style={{ marginTop: 'var(--spacing-lg)' }}>
          <div className="post-carousel">
            <IGCarousel images={[
              '/gallery/0210奈良縣櫻井市狹井坐大神荒魂神社、若宮社/1.webp',
              '/gallery/0210奈良縣櫻井市狹井坐大神荒魂神社、若宮社/2.webp',
              '/gallery/0210奈良縣櫻井市狹井坐大神荒魂神社、若宮社/3.webp',
              '/gallery/0210奈良縣櫻井市狹井坐大神荒魂神社、若宮社/4.webp',
              '/gallery/0210奈良縣櫻井市狹井坐大神荒魂神社、若宮社/5.webp',
              '/gallery/0210奈良縣櫻井市狹井坐大神荒魂神社、若宮社/6.webp',
              '/gallery/0210奈良縣櫻井市狹井坐大神荒魂神社、若宮社/7.webp',
              '/gallery/0210奈良縣櫻井市狹井坐大神荒魂神社、若宮社/8.webp'
            ]} />
          </div>
          <div className="post-text">
            <h3 className="post-title">0210-D15.奈良縣櫻井市狹井坐大神荒魂神社、若宮</h3>
            
            <p>沿著大神神社的步道前行，來到狹井坐大神荒魂神社。相較本社的開闊延展，這裡被樹林緊緊包覆，顯得內斂且靜謐。光線從枝葉間細碎落下，這樣的光景讓我不自覺收斂心神。</p>
            <p>一旁的御神水「藥井之水」，吸引著參拜者汲取、停留。清冽的水意，是一種與神明連結的方式，也是一種溫和的淨化。此處祭祀大物主大神的「荒魂」—在神道觀念中，此象徵變化與前行的力量。來到這裡的人，往往不只是祈求平順，更是帶著想突破現狀的願望，在內心深處與自己對話。</p>
            <p>下山返程途中，經過靜靜佇立一旁的若宮社。除了一座社殿沒有多餘的建築，更少有人煙，時間在此彷彿凝結一般。相較大神神社的莊嚴厚重，這裡更像一處被輕輕守護的角落，默默地存在著。</p>
            <p>這樣的空間，讓人想起台灣街角的小廟。規模不大，卻承接著日常情感與信仰，在需要的時候被想起。若宮社作為分靈之所，也象徵神明力量的延續，靜靜守護此地的緣分與日常。</p>
          
            <div className="next-post-wrapper">
              <a href="#post-29" className="next-post-btn" onClick={(e) => {
                e.preventDefault();
                document.querySelector('#post-29').scrollIntoView({ behavior: 'smooth' });
              }}>前往下一篇 ⛩️</a>
            </div>
          </div>
                </ScrollAnimatedPost>

        {/* Region: 山陽 */}
        </div>
<div className="region-zone" data-region="sanyo">
<div id="region-4" className="region-divider">
          <h2 className="region-title">山陽</h2>
        </div>
{/* Post: 0201岡山縣岡山市吉備津彥神社 */}
        <ScrollAnimatedPost id="post-29" className="post-container" style={{ marginTop: 'var(--spacing-lg)' }}>
          <div className="post-carousel">
            <IGCarousel images={[
              '/gallery/0201岡山縣岡山市吉備津彥神社/1.webp',
              '/gallery/0201岡山縣岡山市吉備津彥神社/2.webp',
              '/gallery/0201岡山縣岡山市吉備津彥神社/3.webp',
              '/gallery/0201岡山縣岡山市吉備津彥神社/4.webp',
              '/gallery/0201岡山縣岡山市吉備津彥神社/5.webp',
              '/gallery/0201岡山縣岡山市吉備津彥神社/6.webp',
              '/gallery/0201岡山縣岡山市吉備津彥神社/7.webp',
              '/gallery/0201岡山縣岡山市吉備津彥神社/8.webp',
              '/gallery/0201岡山縣岡山市吉備津彥神社/9.webp',
              '/gallery/0201岡山縣岡山市吉備津彥神社/10.webp',
              '/gallery/0201岡山縣岡山市吉備津彥神社/11.webp',
              '/gallery/0201岡山縣岡山市吉備津彥神社/12.webp',
              '/gallery/0201岡山縣岡山市吉備津彥神社/13.webp',
              '/gallery/0201岡山縣岡山市吉備津彥神社/14.webp',
              '/gallery/0201岡山縣岡山市吉備津彥神社/15.webp',
              '/gallery/0201岡山縣岡山市吉備津彥神社/16.webp',
              '/gallery/0201岡山縣岡山市吉備津彥神社/17.webp',
              '/gallery/0201岡山縣岡山市吉備津彥神社/18.webp'
            ]} />
          </div>
          <div className="post-text">
            <h3 className="post-title">0201岡山縣岡山市吉備津彥神社</h3>
            
            <p>相較於吉備津神社，吉備津彥神社的參拜者顯得懸殊許多，境內更為寂靜。然而，從神職人員的人數與忙碌狀態來看，仍能感受到這裡作為信仰核心的分量。</p>
            <p>儘管大門正在整修，布幕與鷹架勾勒出現代的輪廓，卻無法掩去那份沉澱已久的氣息。清幽彷彿自遠古以來便在此醞釀，緩緩流動於整個領域之中。</p>
            <p>喧囂止於門外，而心一側，卻慢了下來。</p>
            <p>吉備津彥神社為備前國一宮，主祭神同樣是大吉備津彥命。與吉備津神社不同的是兩者分屬不同令制國——備前與備中，卻共享同一位神祇與傳說源流。</p>
            <p>相較於氣勢恢宏的吉備津神社，吉備津彥神社多了一分低調內斂與日常。</p>
          
            <div className="next-post-wrapper">
              <a href="#post-30" className="next-post-btn" onClick={(e) => {
                e.preventDefault();
                document.querySelector('#post-30').scrollIntoView({ behavior: 'smooth' });
              }}>前往下一篇 ⛩️</a>
            </div>
          </div>
                </ScrollAnimatedPost>
{/* Post: 0201岡山縣岡山市吉備津神社 */}
        <ScrollAnimatedPost id="post-30" className="post-container" style={{ marginTop: 'var(--spacing-lg)' }}>
          <div className="post-carousel">
            <IGCarousel images={[
              '/gallery/0201岡山縣岡山市吉備津神社/1.webp',
              '/gallery/0201岡山縣岡山市吉備津神社/2.webp',
              '/gallery/0201岡山縣岡山市吉備津神社/3.webp',
              '/gallery/0201岡山縣岡山市吉備津神社/4.webp',
              '/gallery/0201岡山縣岡山市吉備津神社/5.webp',
              '/gallery/0201岡山縣岡山市吉備津神社/6.webp',
              '/gallery/0201岡山縣岡山市吉備津神社/7.webp',
              '/gallery/0201岡山縣岡山市吉備津神社/8.webp',
              '/gallery/0201岡山縣岡山市吉備津神社/9.webp',
              '/gallery/0201岡山縣岡山市吉備津神社/10.webp',
              '/gallery/0201岡山縣岡山市吉備津神社/11.webp',
              '/gallery/0201岡山縣岡山市吉備津神社/12.webp',
              '/gallery/0201岡山縣岡山市吉備津神社/13.webp',
              '/gallery/0201岡山縣岡山市吉備津神社/14.webp',
              '/gallery/0201岡山縣岡山市吉備津神社/15.webp',
              '/gallery/0201岡山縣岡山市吉備津神社/16.webp',
              '/gallery/0201岡山縣岡山市吉備津神社/17.webp',
              '/gallery/0201岡山縣岡山市吉備津神社/18.webp',
              '/gallery/0201岡山縣岡山市吉備津神社/19.webp',
              '/gallery/0201岡山縣岡山市吉備津神社/20.webp'
            ]} />
          </div>
          <div className="post-text">
            <h3 className="post-title">0201 岡山縣岡山市 吉備津神社</h3>
            
            <p>搭乘吉備線前往吉備津神社的路途中，發現沿線多是無人車站。</p>
            <p>列車一站一站停靠，又緩緩駛離。</p>
            <p>月台靜悄悄的，沒有喧鬧。</p>
            <p>風與日光，守著各自的日常。</p>
            <p>下車後踏上參道，望向前方，午後的暖陽正斜斜灑落。</p>
            <p>光在那條又長又直的參道，光在兩旁茂密樹林擁抱之中延伸，光在腳邊流動。</p>
            <p>單純只是因為看到這樣的風景，心裏就充滿了歡喜。</p>
            <p>吉備津神社為備中國一宮，主祭神是大吉備津彥命。在傳說中，祂被視為「桃太郎」故事的原型人物。</p>
            <p>現存本殿為室町時代建築，是採「吉備津造」的獨特樣式。</p>
            <p>神社最具代表性的是那條長達約360公尺的木造迴廊。筆直延伸於山坡之上，光影在柱間流動，腳步聲在木板上回響，走在上頭看到的畫面就像是時間慵懶伸腰之後再輕輕的安放。</p>
          
            <div className="next-post-wrapper">
              <a href="#post-31" className="next-post-btn" onClick={(e) => {
                e.preventDefault();
                document.querySelector('#post-31').scrollIntoView({ behavior: 'smooth' });
              }}>前往下一篇 ⛩️</a>
            </div>
          </div>
                </ScrollAnimatedPost>
{/* Post: 0201岡山縣津山市 */}
        <ScrollAnimatedPost id="post-31" className="post-container" style={{ marginTop: 'var(--spacing-lg)' }}>
          <div className="post-carousel">
            <IGCarousel images={[
              '/gallery/0201岡山縣津山市/1.webp',
              '/gallery/0201岡山縣津山市/2.webp',
              '/gallery/0201岡山縣津山市/3.webp',
              '/gallery/0201岡山縣津山市/4.webp',
              '/gallery/0201岡山縣津山市/5.webp',
              '/gallery/0201岡山縣津山市/6.webp',
              '/gallery/0201岡山縣津山市/7.webp',
              '/gallery/0201岡山縣津山市/8.webp',
              '/gallery/0201岡山縣津山市/9.webp',
              '/gallery/0201岡山縣津山市/10.webp',
              '/gallery/0201岡山縣津山市/11.webp',
              '/gallery/0201岡山縣津山市/12.webp'
            ]} />
          </div>
          <div className="post-text">
            <h3 className="post-title">0201岡山縣津山市</h3>
            
            <p>津山市位於岡山北部、中國山地之間，是岡山縣中少了一分喧鬧、多了一分古意的城下町。</p>
            <p>信步在街頭，遊走在老街、武家屋敷遺跡、寺社與河川之間，帶點從容的感受與季節並肩的風景。</p>
          
            <div className="next-post-wrapper">
              <a href="#post-32" className="next-post-btn" onClick={(e) => {
                e.preventDefault();
                document.querySelector('#post-32').scrollIntoView({ behavior: 'smooth' });
              }}>前往下一篇 ⛩️</a>
            </div>
          </div>
                </ScrollAnimatedPost>

        {/* Region: 山陰 */}
        </div>
<div className="region-zone" data-region="sanin">
<div id="region-5" className="region-divider">
          <h2 className="region-title">山陰</h2>
        </div>
{/* Post: 0202島根縣出雲市出雲大社 */}
        <ScrollAnimatedPost id="post-32" className="post-container" style={{ marginTop: 'var(--spacing-lg)' }}>
          <div className="post-carousel">
            <IGCarousel images={[
              '/gallery/0202島根縣出雲市出雲大社/1.webp',
              '/gallery/0202島根縣出雲市出雲大社/2.webp',
              '/gallery/0202島根縣出雲市出雲大社/3.webp',
              '/gallery/0202島根縣出雲市出雲大社/4.webp',
              '/gallery/0202島根縣出雲市出雲大社/5.webp',
              '/gallery/0202島根縣出雲市出雲大社/6.webp',
              '/gallery/0202島根縣出雲市出雲大社/7.webp',
              '/gallery/0202島根縣出雲市出雲大社/8.webp',
              '/gallery/0202島根縣出雲市出雲大社/9.webp',
              '/gallery/0202島根縣出雲市出雲大社/10.webp',
              '/gallery/0202島根縣出雲市出雲大社/11.webp',
              '/gallery/0202島根縣出雲市出雲大社/12.webp',
              '/gallery/0202島根縣出雲市出雲大社/13.webp',
              '/gallery/0202島根縣出雲市出雲大社/14.webp',
              '/gallery/0202島根縣出雲市出雲大社/15.webp',
              '/gallery/0202島根縣出雲市出雲大社/16.webp',
              '/gallery/0202島根縣出雲市出雲大社/17.webp',
              '/gallery/0202島根縣出雲市出雲大社/18.webp',
              '/gallery/0202島根縣出雲市出雲大社/19.webp',
              '/gallery/0202島根縣出雲市出雲大社/20.webp'
            ]} />
          </div>
          <div className="post-text">
            <h3 className="post-title">0202-D8.島根縣出雲市 出雲大社</h3>
            
            <p>神道神話之中，流傳著無數版本與分歧的敘事。故事或有差異，但始終不變的，是信仰體系裡那至高的一社一宮——出雲大社與伊勢神宮。</p>
            <p>因此，親身探訪這一宮一社，始終是我放在心中的願望。</p>
            <p>多虧時節與時間的巧合，讓我得以在幾乎無人的傍晚參拜出雲大社。而我，就這麼恰好靜靜地走進其中。</p>
            <p>有趣的是，除了神社本身所承載的神道信仰，當地亦存在著名為「出雲大社教」的宗教組織。它擁有自身的體系與活動，在歷史的延伸中，發展出屬於自己的脈絡。</p>
            <p>出雲大社主祭神為大國主神。</p>
            <p>在《古事記》之中，祂是經營國土之神，是醫治白兔的慈悲者，也是調和諸神、使萬物得以安放其位的存在。神話為祂留下許多面貌，而最為人熟知的，莫過於「國讓り」。</p>
            <p>當天照大神一系準備統治葦原中國時，大國主神選擇退讓，將地上世界交出，自己則留在出雲。作為交換，祂要求建立一座宏偉的神殿，安放祂的神威。</p>
            <p>那座神殿——據說，便是出雲大社的起源。</p>
            <p>因此，大國主神成為那位「退一步之後，仍然被尊重的神」。</p>
            <p>或許也正因如此，祂被尊稱為——縁結び之神。</p>
          
            <div className="next-post-wrapper">
              <a href="#post-33" className="next-post-btn" onClick={(e) => {
                e.preventDefault();
                document.querySelector('#post-33').scrollIntoView({ behavior: 'smooth' });
              }}>前往下一篇 ⛩️</a>
            </div>
          </div>
                </ScrollAnimatedPost>
{/* Post: 0202島根縣松江市松江城 */}
        <ScrollAnimatedPost id="post-33" className="post-container" style={{ marginTop: 'var(--spacing-lg)' }}>
          <div className="post-carousel">
            <IGCarousel images={[
              '/gallery/0202島根縣松江市松江城/1.webp',
              '/gallery/0202島根縣松江市松江城/2.webp',
              '/gallery/0202島根縣松江市松江城/3.webp',
              '/gallery/0202島根縣松江市松江城/4.webp',
              '/gallery/0202島根縣松江市松江城/5.webp',
              '/gallery/0202島根縣松江市松江城/6.webp',
              '/gallery/0202島根縣松江市松江城/7.webp',
              '/gallery/0202島根縣松江市松江城/8.webp',
              '/gallery/0202島根縣松江市松江城/9.webp',
              '/gallery/0202島根縣松江市松江城/10.webp',
              '/gallery/0202島根縣松江市松江城/11.webp',
              '/gallery/0202島根縣松江市松江城/12.webp',
              '/gallery/0202島根縣松江市松江城/13.webp',
              '/gallery/0202島根縣松江市松江城/14.webp',
              '/gallery/0202島根縣松江市松江城/15.webp',
              '/gallery/0202島根縣松江市松江城/16.webp',
              '/gallery/0202島根縣松江市松江城/17.webp'
            ]} />
          </div>
          <div className="post-text">
            <h3 className="post-title">0202-D8. 島根縣松江市 松江城</h3>
            
            <p>在傾盆大雨之中登上松江城天守，俯瞰整座松江市景。</p>
            <p>雨絲密密落下，冬日的風強而冷，吹得我直打哆嗦。</p>
            <p>腳下的木頭地板透著冰涼，隨著步伐發出咿呀咿呀的聲響，彷彿一聲聲提醒著這座城走過的歲月。</p>
            <p>或許正因如此，與其他城池相比，登城的人並不算多。</p>
            <p>天地被雨水包圍，城市的輪廓在霧氣裡變得模糊而遙遠。</p>
            <p>回到城池廣場，一位年邁的長輩身著武士服，為旅行團細細講述歷史。他的聲音在雨中依然清晰，語氣裡有對這座城的熟悉與珍惜。我沒有靠得太近，只是默默站在一旁聽著，讓關於往昔的故事與雨聲交織。</p>
            <p>我就這樣站著，任由時間慢慢流逝。</p>
            <p>松江城建於1611年，是日本現存十二天守之一，也是少數保留原始結構的國寶城郭。</p>
            <p>不同於被稱為白鷺城的姬路城，松江城以深色木板外觀聞名，因此亦有「千鳥城」之稱。</p>
            <p>城郭依宍道湖與堀川而建，水道環繞，城與水相依，是典型的平山城構造。</p>
            <p>風雨之中，這座深色的城靜靜佇立。</p>
            <p>而我，也在那片雨幕裡，短暫地與它並肩。</p>
          
            <div className="next-post-wrapper">
              <a href="#post-34" className="next-post-btn" onClick={(e) => {
                e.preventDefault();
                document.querySelector('#post-34').scrollIntoView({ behavior: 'smooth' });
              }}>前往下一篇 ⛩️</a>
            </div>
          </div>
                </ScrollAnimatedPost>
{/* Post: 0202島根縣松江市神魂神社 */}
        <ScrollAnimatedPost id="post-34" className="post-container" style={{ marginTop: 'var(--spacing-lg)' }}>
          <div className="post-carousel">
            <IGCarousel images={[
              '/gallery/0202島根縣松江市神魂神社/1.webp',
              '/gallery/0202島根縣松江市神魂神社/2.webp',
              '/gallery/0202島根縣松江市神魂神社/3.webp',
              '/gallery/0202島根縣松江市神魂神社/4.webp',
              '/gallery/0202島根縣松江市神魂神社/5.webp',
              '/gallery/0202島根縣松江市神魂神社/6.webp',
              '/gallery/0202島根縣松江市神魂神社/7.webp',
              '/gallery/0202島根縣松江市神魂神社/8.webp',
              '/gallery/0202島根縣松江市神魂神社/9.webp',
              '/gallery/0202島根縣松江市神魂神社/10.webp',
              '/gallery/0202島根縣松江市神魂神社/11.webp',
              '/gallery/0202島根縣松江市神魂神社/12.webp'
            ]} />
          </div>
          <div className="post-text">
            <h3 className="post-title">0202-D8. 島根縣松江市神魂神社</h3>
            
            <p>此次參拜，本懷著一份敬意而來，未曾想到，竟也留下些許遺憾。</p>
            <p>於授與所前，親眼見一名參拜者靜候良久。神職人員明知有人等待，卻仍安然於室內歇息。直至電鈴響過數次，方才現身。其神情之間，似未見絲毫迎接信眾的從容，反而流露幾分不耐。</p>
            <p>當參拜者以英語表達欲購授與品之意，對方未置一詞，只以冷然目光相對。即便對方已備妥翻譯文字，恭敬呈上，亦未見其低頭一瞥。最終，只以略帶怒意的手勢示意離去。</p>
            <p>信仰之地，本應承載包容與慈心。然當求取心意之人，反被如此對待，心中難免生出一絲寒意。或許只是偶然之事，但那份失落，卻也真切存在。</p>
            <p>仍願此地長久安穩。只是對於那日的記憶，終究無法如初般純粹。</p>
            <p>神魂神社位於松江郊外的山麓間，是一座極具歷史分量的古社。主祭神為伊弉冊大神（伊邪那美命），承載著出雲地方深層且古老的信仰記憶。</p>
            <p>相較於熱鬧的出雲大社，這裡顯得格外靜謐。</p>
            <p>少了人潮，多了歷史悠久沉澱後緩慢流動的時間感。</p>
          
            <div className="next-post-wrapper">
              <a href="#post-35" className="next-post-btn" onClick={(e) => {
                e.preventDefault();
                document.querySelector('#post-35').scrollIntoView({ behavior: 'smooth' });
              }}>前往下一篇 ⛩️</a>
            </div>
          </div>
                </ScrollAnimatedPost>
{/* Post: 0203松江市美保關町美保神社 */}
        <ScrollAnimatedPost id="post-35" className="post-container" style={{ marginTop: 'var(--spacing-lg)' }}>
          <div className="post-carousel">
            <IGCarousel images={[
              '/gallery/0203松江市美保關町美保神社/1.webp',
              '/gallery/0203松江市美保關町美保神社/2.webp',
              '/gallery/0203松江市美保關町美保神社/3.webp',
              '/gallery/0203松江市美保關町美保神社/4.webp',
              '/gallery/0203松江市美保關町美保神社/5.webp',
              '/gallery/0203松江市美保關町美保神社/6.webp',
              '/gallery/0203松江市美保關町美保神社/7.webp',
              '/gallery/0203松江市美保關町美保神社/8.webp',
              '/gallery/0203松江市美保關町美保神社/9.webp',
              '/gallery/0203松江市美保關町美保神社/10.webp',
              '/gallery/0203松江市美保關町美保神社/11.webp',
              '/gallery/0203松江市美保關町美保神社/12.webp',
              '/gallery/0203松江市美保關町美保神社/13.webp',
              '/gallery/0203松江市美保關町美保神社/14.webp',
              '/gallery/0203松江市美保關町美保神社/15.webp',
              '/gallery/0203松江市美保關町美保神社/16.webp',
              '/gallery/0203松江市美保關町美保神社/17.webp',
              '/gallery/0203松江市美保關町美保神社/18.webp',
              '/gallery/0203松江市美保關町美保神社/19.webp',
              '/gallery/0203松江市美保關町美保神社/20.webp'
            ]} />
          </div>
          <div className="post-text">
            <h3 className="post-title">0203-D9.島根縣松江市美保關町 美保神社</h3>
            
            <p>那天查詢導航時，看著那條筆直橫越水面的路線，只覺得荒謬又不可思議。</p>
            <p>於是決定從米子前往松江，再搭上往美保關方向的公車，最後轉乘一輛六人座的小車一路搖晃著前往美保神社。</p>
            <p>輾轉折騰了兩個多小時終於抵達。</p>
            <p>美保關町的海風迎面而來。抬頭能看見準備降落米子機場的班機劃過天際，遠方是伯耆大山的輪廓，腳下是遼闊的日本海，那景色美得幾乎令人屏息。</p>
            <p>神社附近的青石畳通り向前延伸，石板在陽光下泛著柔和光澤。</p>
            <p>後來才發現，原來可以從附近的渡船場搭乘在地小巴，經由境港大橋回到境港，車程幾乎縮短了一半以上。</p>
            <p>當下只覺得繞了一大圈，如今回想，這應該是旅行裡最溫柔的伏筆吧。</p>
            <p>美保神社面向日本海而立，背倚青山，被視為「惠比壽大神的總本宮」。主祭神為事代主神（惠比壽），同時也供奉三穗津姬命。</p>
            <p>事代主神是大國主之子。在「國讓り」神話中，當天照大神一系前來詢問統治權時，真正做出決定、代表父神回應的，正是事代主神。</p>
            <p>後世逐漸與「惠比壽」信仰合流，成為七福神中唯一日本本土出身的神明。</p>
            <p>因此，美保神社常被視為「惠比壽信仰的源流之地」。</p>
          
            <div className="next-post-wrapper">
              <a href="#post-36" className="next-post-btn" onClick={(e) => {
                e.preventDefault();
                document.querySelector('#post-36').scrollIntoView({ behavior: 'smooth' });
              }}>前往下一篇 ⛩️</a>
            </div>
          </div>
                </ScrollAnimatedPost>
{/* Post: 0204鳥取縣大山町大神山神社奧宮與大山寺 */}
        <ScrollAnimatedPost id="post-36" className="post-container" style={{ marginTop: 'var(--spacing-lg)' }}>
          <div className="post-carousel">
            <IGCarousel images={[
              '/gallery/0204鳥取縣大山町大神山神社奧宮與大山寺/1.webp',
              '/gallery/0204鳥取縣大山町大神山神社奧宮與大山寺/2.webp',
              '/gallery/0204鳥取縣大山町大神山神社奧宮與大山寺/3.webp',
              '/gallery/0204鳥取縣大山町大神山神社奧宮與大山寺/4.webp',
              '/gallery/0204鳥取縣大山町大神山神社奧宮與大山寺/5.webp',
              '/gallery/0204鳥取縣大山町大神山神社奧宮與大山寺/6.webp',
              '/gallery/0204鳥取縣大山町大神山神社奧宮與大山寺/7.webp',
              '/gallery/0204鳥取縣大山町大神山神社奧宮與大山寺/8.webp',
              '/gallery/0204鳥取縣大山町大神山神社奧宮與大山寺/9.webp',
              '/gallery/0204鳥取縣大山町大神山神社奧宮與大山寺/10.webp',
              '/gallery/0204鳥取縣大山町大神山神社奧宮與大山寺/11.webp',
              '/gallery/0204鳥取縣大山町大神山神社奧宮與大山寺/12.webp',
              '/gallery/0204鳥取縣大山町大神山神社奧宮與大山寺/13.webp',
              '/gallery/0204鳥取縣大山町大神山神社奧宮與大山寺/14.webp',
              '/gallery/0204鳥取縣大山町大神山神社奧宮與大山寺/15.webp',
              '/gallery/0204鳥取縣大山町大神山神社奧宮與大山寺/16.webp',
              '/gallery/0204鳥取縣大山町大神山神社奧宮與大山寺/17.webp',
              '/gallery/0204鳥取縣大山町大神山神社奧宮與大山寺/18.webp',
              '/gallery/0204鳥取縣大山町大神山神社奧宮與大山寺/19.webp',
              '/gallery/0204鳥取縣大山町大神山神社奧宮與大山寺/20.webp'
            ]} />
          </div>
          <div className="post-text">
            <h3 className="post-title">0204-D.10.鳥取縣大山町大神山神社奧宮與大山寺</h3>
            
            <p>一天只有一隻手掌可數的巴士班次前往大山。沿途道路旁的積雪越堆越高，視線裡的白也越來越厚。隨著海拔爬升，視野中所見的景色也慢慢覆上了一層靜默。</p>
            <p>踏出車門便看見鏟雪車隆隆作響，將幾乎高過我身形的積雪推開，清出一條窄路。</p>
            <p>不踏不知道，積雪處一腳踩下去，雪竟能陷入幾分。</p>
            <p>即便清理過的路面，在融雪之後又迅速結成薄冰，行走間讓我吃盡苦頭。</p>
            <p>一路向上攀行，還未抵達大山寺的門坊，便已在參道上滑得東倒西歪。</p>
            <p>頭頂古木枝枒間的積雪也毫不遲疑地墜落，每一次經過，都忍不住膽戰心驚。</p>
            <p>後來轉向前往大神山神社奧宮。</p>
            <p>陡升的石階早已被厚雪掩埋，積雪之下的高度無從判斷。</p>
            <p>每一步都帶著試探，也帶著不安。</p>
            <p>最終，一寺一社都只能在半途止步。</p>
            <p>或許未來的某一天，我仍有機會再次踏上大山，完成那未竟的參拜。</p>
            <p>大神山神社奧宮隱於山林深處，主祭神為大山祇大神。</p>
            <p>在神佛習合時代，與大山寺共構出一整座「山即信仰」的世界。</p>
            <p>而大山寺，創建可追溯至奈良時代，曾是西日本屈指可數的天台宗重鎮。</p>
            <p>一條參道，連結兩種信仰，卻指向同一份敬畏。</p>
          
            <div className="next-post-wrapper">
              <a href="#post-37" className="next-post-btn" onClick={(e) => {
                e.preventDefault();
                document.querySelector('#post-37').scrollIntoView({ behavior: 'smooth' });
              }}>前往下一篇 ⛩️</a>
            </div>
          </div>
                </ScrollAnimatedPost>
{/* Post: 0204鳥取縣鳥取市因幡國一宮 宇倍神社 */}
        <ScrollAnimatedPost id="post-37" className="post-container" style={{ marginTop: 'var(--spacing-lg)' }}>
          <div className="post-carousel">
            <IGCarousel images={[
              '/gallery/0204鳥取縣鳥取市因幡國一宮 宇倍神社/1.webp',
              '/gallery/0204鳥取縣鳥取市因幡國一宮 宇倍神社/2.webp',
              '/gallery/0204鳥取縣鳥取市因幡國一宮 宇倍神社/3.webp',
              '/gallery/0204鳥取縣鳥取市因幡國一宮 宇倍神社/4.webp',
              '/gallery/0204鳥取縣鳥取市因幡國一宮 宇倍神社/5.webp',
              '/gallery/0204鳥取縣鳥取市因幡國一宮 宇倍神社/6.webp',
              '/gallery/0204鳥取縣鳥取市因幡國一宮 宇倍神社/7.webp',
              '/gallery/0204鳥取縣鳥取市因幡國一宮 宇倍神社/8.webp',
              '/gallery/0204鳥取縣鳥取市因幡國一宮 宇倍神社/9.webp',
              '/gallery/0204鳥取縣鳥取市因幡國一宮 宇倍神社/10.webp',
              '/gallery/0204鳥取縣鳥取市因幡國一宮 宇倍神社/11.webp'
            ]} />
          </div>
          <div className="post-text">
            <h3 className="post-title">0204-D9.鳥取縣鳥取市因幡國一宮 宇倍神社</h3>
            
            <p>穿過長長的參道與石階，社殿靜靜佇立在林木之間。</p>
            <p>這裡沒有門庭若市的熱鬧，反而多了一種地方古社特有的沉穩與內斂。</p>
            <p>神社也與社區相鄰。行經的住宅、幼兒中心不時傳來孩子們單純而清亮的笑聲。</p>
            <p>那樣日常的聲音，在冬日午後的暖陽裡顯得格外溫柔，彷彿幸福正緩緩流動，沿著融化的雪水在這片靜謐之中悄悄擴散。</p>
            <p>宇倍神社是因幡國的一宮，主祭神為武內宿禰——日本神話與古代史中極具傳奇色彩的人物。</p>
            <p>傳說他歷仕五朝天皇，被視為長壽、忠誠與智慧的象徵。</p>
            <p>也因此，他成為許多日本氏族與地方信仰的重要祖神。</p>
            <p>在古代因幡國的政治與文化體系之中，宇倍神社長久以來都是重要的精神中心。</p>
            <p>值得一提的是，宇倍神社曾被選為五圓紙幣背面的圖案。</p>
            <p>在那個時代，日本政府以這座地方一宮作為紙幣意象，也某種程度象徵著神道信仰在國家精神中的位置。</p>
          
            <div className="next-post-wrapper">
              <a href="#post-38" className="next-post-btn" onClick={(e) => {
                e.preventDefault();
                document.querySelector('#post-38').scrollIntoView({ behavior: 'smooth' });
              }}>前往下一篇 ⛩️</a>
            </div>
          </div>
                </ScrollAnimatedPost>
{/* Post: 0204鳥取縣鳥取市樗谿神社 */}
        <ScrollAnimatedPost id="post-38" className="post-container" style={{ marginTop: 'var(--spacing-lg)' }}>
          <div className="post-carousel">
            <IGCarousel images={[
              '/gallery/0204鳥取縣鳥取市樗谿神社/1.webp',
              '/gallery/0204鳥取縣鳥取市樗谿神社/2.webp',
              '/gallery/0204鳥取縣鳥取市樗谿神社/3.webp',
              '/gallery/0204鳥取縣鳥取市樗谿神社/4.webp',
              '/gallery/0204鳥取縣鳥取市樗谿神社/5.webp',
              '/gallery/0204鳥取縣鳥取市樗谿神社/6.webp',
              '/gallery/0204鳥取縣鳥取市樗谿神社/7.webp',
              '/gallery/0204鳥取縣鳥取市樗谿神社/8.webp',
              '/gallery/0204鳥取縣鳥取市樗谿神社/9.webp',
              '/gallery/0204鳥取縣鳥取市樗谿神社/10.webp',
              '/gallery/0204鳥取縣鳥取市樗谿神社/11.webp',
              '/gallery/0204鳥取縣鳥取市樗谿神社/12.webp',
              '/gallery/0204鳥取縣鳥取市樗谿神社/13.webp',
              '/gallery/0204鳥取縣鳥取市樗谿神社/14.webp',
              '/gallery/0204鳥取縣鳥取市樗谿神社/15.webp',
              '/gallery/0204鳥取縣鳥取市樗谿神社/16.webp'
            ]} />
          </div>
          <div className="post-text">
            <h3 className="post-title">0204-D9.鳥取縣鳥取市樗谿神社</h3>
            
            <p>神社境內杉木高聳，冬日的枝影在地面拉出細長的線條。</p>
            <p>沒有什麼參拜者，也不見神職人員的身影。</p>
            <p>只有幾位老爺爺、老奶奶安靜地站著寫生，畫紙上是雪後的神域與光。</p>
            <p>我獨自走在積雪深厚的參道上，腳步聲被雪吞沒，一路上幾乎沒有什麼人。</p>
            <p>這裡像是遺世獨立之處，純粹、鮮明，安靜得近乎透明。</p>
            <p>樗谿神社創建於明治時代，主祀池田光仲與歷代鳥取藩主，屬於近代「別格官幣社」之一。</p>
            <p>與多數源於上古神話的神社不同，它誕生於國家體制逐步邁向近代化的時期，是一個歷史的轉折點。</p>
          
            <div className="next-post-wrapper">
              <a href="#post-39" className="next-post-btn" onClick={(e) => {
                e.preventDefault();
                document.querySelector('#post-39').scrollIntoView({ behavior: 'smooth' });
              }}>前往下一篇 ⛩️</a>
            </div>
          </div>
                </ScrollAnimatedPost>

        {/* Region: 滋賀 */}
        </div>
<div className="region-zone" data-region="shiga">
<div id="region-6" className="region-divider">
          <h2 className="region-title">滋賀</h2>
        </div>
{/* Post: 0207日本滋賀縣大津市近江神宮 */}
        <ScrollAnimatedPost id="post-39" className="post-container" style={{ marginTop: 'var(--spacing-lg)' }}>
          <div className="post-carousel">
            <IGCarousel images={[
              '/gallery/0207日本滋賀縣大津市近江神宮/1.webp',
              '/gallery/0207日本滋賀縣大津市近江神宮/2.webp',
              '/gallery/0207日本滋賀縣大津市近江神宮/3.webp',
              '/gallery/0207日本滋賀縣大津市近江神宮/4.webp',
              '/gallery/0207日本滋賀縣大津市近江神宮/5.webp',
              '/gallery/0207日本滋賀縣大津市近江神宮/6.webp',
              '/gallery/0207日本滋賀縣大津市近江神宮/7.webp',
              '/gallery/0207日本滋賀縣大津市近江神宮/8.webp',
              '/gallery/0207日本滋賀縣大津市近江神宮/9.webp',
              '/gallery/0207日本滋賀縣大津市近江神宮/10.webp',
              '/gallery/0207日本滋賀縣大津市近江神宮/11.webp'
            ]} />
          </div>
          <div className="post-text">
            <h3 className="post-title">0207-D12.日本滋賀縣大津市近江神宮</h3>
            
            <p>當初會來到這裡，其實是因為《花牌情緣》。</p>
            <p>故事中最重要的舞台之一，正是近江神宮。</p>
            <p>每年一月舉行的「競技歌牌名人戰、女王戰」決賽，就在這座神宮的近江勸學館舉行。</p>
            <p>作品中選手跪坐在榻榻米上屏息等待、讀手誦出和歌的瞬間、手掌劃過榻榻米擊牌的聲響，都發生在這裡。</p>
            <p>也正因為這部作品，近江神宮逐漸被許多人視為「歌牌的聖地」。走在參道與社殿之間時，腦海中不時浮現那些比賽場景，彷彿仍能聽見牌被迅速拍下的聲音。</p>
            <p>近江神宮供奉的是天智天皇。</p>
            <p>他被視為日本古代政治制度的重要奠基者之一。7世紀在大化改新之後推動中央集權改革，並制定「近江令」，對後來律令國家體制的形成影響深遠。</p>
            <p>西元667年，天智天皇將都城遷至近江大津宮，使大津一帶成為當時的政治中心。為紀念這位天皇，近江神宮於1940年（昭和15年）建立。相較日本許多古老神社而言，它屬於較近代的神宮。</p>
            <p>神宮建築採近代復古樣式，朱紅色社殿在林木之間格外醒目，整體空間端正而莊重。</p>
          
            <div className="next-post-wrapper">
              <a href="#post-40" className="next-post-btn" onClick={(e) => {
                e.preventDefault();
                document.querySelector('#post-40').scrollIntoView({ behavior: 'smooth' });
              }}>前往下一篇 ⛩️</a>
            </div>
          </div>
                </ScrollAnimatedPost>
{/* Post: 0207滋賀縣大津市園城寺 (三井寺) */}
        <ScrollAnimatedPost id="post-40" className="post-container" style={{ marginTop: 'var(--spacing-lg)' }}>
          <div className="post-carousel">
            <IGCarousel images={[
              '/gallery/0207滋賀縣大津市園城寺 (三井寺)/1.webp',
              '/gallery/0207滋賀縣大津市園城寺 (三井寺)/2.webp',
              '/gallery/0207滋賀縣大津市園城寺 (三井寺)/3.webp',
              '/gallery/0207滋賀縣大津市園城寺 (三井寺)/4.webp',
              '/gallery/0207滋賀縣大津市園城寺 (三井寺)/5.webp',
              '/gallery/0207滋賀縣大津市園城寺 (三井寺)/6.webp',
              '/gallery/0207滋賀縣大津市園城寺 (三井寺)/7.webp',
              '/gallery/0207滋賀縣大津市園城寺 (三井寺)/8.webp',
              '/gallery/0207滋賀縣大津市園城寺 (三井寺)/9.webp'
            ]} />
          </div>
          <div className="post-text">
            <h3 className="post-title">0207-D12.滋賀縣大津市 園城寺（三井寺）</h3>
            
            <p>原本抱著想一睹觀音堂風采的心情而來，那裡是近江八景之一「三井晚鐘」的重要場景。不過抵達後才發現目前封鎖，無緣一覽其姿。可惜之餘，只好在境內隨意走走，看看寺院建築與感受山林氣息。其中著名的大黑門以厚重的木造結構立在石階與古木之間，沉穩且威嚴。</p>
            <p>園城寺創建於7世紀，由大友與多王為紀念其父天智天皇而建立。寺名「園城寺」源於天智、天武與持統三位天皇誕生時所使用的「御井之水」，因此又被稱為三井寺。</p>
            <p>平安時代以後，園城寺逐漸發展為天台宗的重要據點，並形成「寺門派」中心，與延曆寺（山門派）並立。兩寺同屬天台宗，卻在歷史上長期競合，使園城寺在日本宗教史中占有特殊位置。</p>
            <p>寺院依山而建，堂宇沿著山坡層層展開，多數建築被列為重要文化財。最著名的「三井晚鐘」更與京都名鐘並列為近江八景之一。當鐘聲在山林與湖畔之間回盪時，氣氛格外悠遠。</p>
            <p>園城寺的位置也十分特別——背靠山林，面向琵琶湖。湖風穿過石階與古木，使整座寺院顯得寬廣而沉靜。</p>
          
            <div className="next-post-wrapper">
              <a href="#post-41" className="next-post-btn" onClick={(e) => {
                e.preventDefault();
                document.querySelector('#post-41').scrollIntoView({ behavior: 'smooth' });
              }}>前往下一篇 ⛩️</a>
            </div>
          </div>
                </ScrollAnimatedPost>
{/* Post: 0207滋賀縣大津市日吉大社 */}
        <ScrollAnimatedPost id="post-41" className="post-container" style={{ marginTop: 'var(--spacing-lg)' }}>
          <div className="post-carousel">
            <IGCarousel images={[
              '/gallery/0207滋賀縣大津市日吉大社/1.webp',
              '/gallery/0207滋賀縣大津市日吉大社/2.webp',
              '/gallery/0207滋賀縣大津市日吉大社/3.webp',
              '/gallery/0207滋賀縣大津市日吉大社/4.webp',
              '/gallery/0207滋賀縣大津市日吉大社/5.webp',
              '/gallery/0207滋賀縣大津市日吉大社/6.webp',
              '/gallery/0207滋賀縣大津市日吉大社/7.webp',
              '/gallery/0207滋賀縣大津市日吉大社/8.webp',
              '/gallery/0207滋賀縣大津市日吉大社/9.webp',
              '/gallery/0207滋賀縣大津市日吉大社/10.webp',
              '/gallery/0207滋賀縣大津市日吉大社/11.webp',
              '/gallery/0207滋賀縣大津市日吉大社/12.webp',
              '/gallery/0207滋賀縣大津市日吉大社/13.webp',
              '/gallery/0207滋賀縣大津市日吉大社/14.webp',
              '/gallery/0207滋賀縣大津市日吉大社/15.webp',
              '/gallery/0207滋賀縣大津市日吉大社/16.webp',
              '/gallery/0207滋賀縣大津市日吉大社/17.webp',
              '/gallery/0207滋賀縣大津市日吉大社/18.webp',
              '/gallery/0207滋賀縣大津市日吉大社/19.webp',
              '/gallery/0207滋賀縣大津市日吉大社/20.webp'
            ]} />
          </div>
          <div className="post-text">
            <h3 className="post-title">0207-D12.滋賀縣大津市日吉大社</h3>
            
            <p>踏入山林之中的日吉大社，首先映入眼簾的是神佛習合時代留下的特色鳥居，也能看見被安置在鐵籠中的猴子。對於牠們自由受限，心中難免有些複雜；但看見籠中堆放著各式蔬果，至少能感受到牠們被妥善照料。</p>
            <p>境內那些歷史悠久的木造社殿深得我心。日吉大社最具代表性的建築形式被稱為「日吉造」，屋頂線條舒展、屋簷深長，整體輪廓古樸而穩重，在山林間顯得格外安定。對於喜歡觀察建築細節的我而言，梁柱結構與屋簷比例都充滿吸引力。</p>
            <p>日吉大社位於比叡山山麓，是全日本約三千多座日吉神社與山王神社的總本社，同時也是守護延曆寺的重要神社。主祭神為大山咋神，掌管山岳、土地與水源，自古被視為比叡山的守護神。</p>
            <p>隨著延曆寺興盛，神社逐漸與佛教發展出深厚關係，形成著名的山王信仰，成為日本神佛習合文化的重要象徵。日文中「猿（さる）」與「去る」同音，因此猴子被視為能驅除災厄的神使。</p>
            <p>若說比叡山上的延曆寺象徵佛教修行的世界，那麼山腳下的日吉大社，便像是守護整座山域的古老神祇。</p>
          
            <div className="next-post-wrapper">
              <a href="#post-42" className="next-post-btn" onClick={(e) => {
                e.preventDefault();
                document.querySelector('#post-42').scrollIntoView({ behavior: 'smooth' });
              }}>前往下一篇 ⛩️</a>
            </div>
          </div>
                </ScrollAnimatedPost>
{/* Post: 0207滋賀縣大津市比叡山延曆寺 */}
        <ScrollAnimatedPost id="post-42" className="post-container" style={{ marginTop: 'var(--spacing-lg)' }}>
          <div className="post-carousel">
            <IGCarousel images={[
              '/gallery/0207滋賀縣大津市比叡山延曆寺/1.webp',
              '/gallery/0207滋賀縣大津市比叡山延曆寺/2.webp',
              '/gallery/0207滋賀縣大津市比叡山延曆寺/3.webp',
              '/gallery/0207滋賀縣大津市比叡山延曆寺/4.webp',
              '/gallery/0207滋賀縣大津市比叡山延曆寺/5.webp',
              '/gallery/0207滋賀縣大津市比叡山延曆寺/6.webp',
              '/gallery/0207滋賀縣大津市比叡山延曆寺/7.webp',
              '/gallery/0207滋賀縣大津市比叡山延曆寺/8.webp',
              '/gallery/0207滋賀縣大津市比叡山延曆寺/9.webp',
              '/gallery/0207滋賀縣大津市比叡山延曆寺/10.webp',
              '/gallery/0207滋賀縣大津市比叡山延曆寺/11.webp',
              '/gallery/0207滋賀縣大津市比叡山延曆寺/12.webp',
              '/gallery/0207滋賀縣大津市比叡山延曆寺/13.webp',
              '/gallery/0207滋賀縣大津市比叡山延曆寺/14.webp',
              '/gallery/0207滋賀縣大津市比叡山延曆寺/15.webp',
              '/gallery/0207滋賀縣大津市比叡山延曆寺/16.webp'
            ]} />
          </div>
          <div className="post-text">
            <h3 className="post-title">0207-D12.滋賀縣大津市比叡山延曆寺</h3>
            
            <p>時隔兩年再次回到滋賀縣。</p>
            <p>當時搭乘纜車上山看雪的感動，至今仍縈繞於心。那片白雪與湖景交織的畫面仍停留在記憶裡某個柔軟的角落，也讓我始終惦念著這片土地所帶來的從容愜意。</p>
            <p>相較於上一次只是單純為了看雪而來，這回將目標重新聚焦在一直吸引我的信仰與歷史上。或許正因如此，心裡那股難以壓抑的雀躍，在滋賀停留的兩天裡毫不掩飾地流露出來。</p>
            <p>只是氣溫的體感，似乎比前五日停留在日本海一側時更加寒冷。裸露在外的肌膚被冷風一吹，很快便凍得幾乎失去知覺。</p>
            <p>坐落於比叡山上的延曆寺，是日本天台宗的總本山，創建於西元788年的平安時代。</p>
            <p>與多數寺院不同，延曆寺並不是單一建築，而是一整座山域所構成的寺院群，分為東塔、西塔與橫川三大區域。</p>
            <p>在日本宗教史上，延曆寺具有極為重要的地位，常被稱為「日本佛教的母山」。長久以來，它既是守護平安京的重要寺院，也培養出許多影響深遠的僧侶。像是淨土宗與日蓮宗等宗派的開山祖師，都曾在這座山中修行。</p>
            <p>比叡山同時也是神佛習合的重要舞台。山腳下的日吉大社作為守護神社，與延曆寺共同構成古代「山王信仰」的體系，形成日本宗教中神佛交融的獨特面貌。</p>
          
            <div className="next-post-wrapper">
              <a href="#post-43" className="next-post-btn" onClick={(e) => {
                e.preventDefault();
                document.querySelector('#post-43').scrollIntoView({ behavior: 'smooth' });
              }}>前往下一篇 ⛩️</a>
            </div>
          </div>
                </ScrollAnimatedPost>
{/* Post: 0208滋賀縣大津市建部大社 */}
        <ScrollAnimatedPost id="post-43" className="post-container" style={{ marginTop: 'var(--spacing-lg)' }}>
          <div className="post-carousel">
            <IGCarousel images={[
              '/gallery/0208滋賀縣大津市建部大社/1.webp',
              '/gallery/0208滋賀縣大津市建部大社/2.webp',
              '/gallery/0208滋賀縣大津市建部大社/3.webp',
              '/gallery/0208滋賀縣大津市建部大社/4.webp',
              '/gallery/0208滋賀縣大津市建部大社/5.webp',
              '/gallery/0208滋賀縣大津市建部大社/6.webp',
              '/gallery/0208滋賀縣大津市建部大社/7.webp',
              '/gallery/0208滋賀縣大津市建部大社/8.webp',
              '/gallery/0208滋賀縣大津市建部大社/9.webp',
              '/gallery/0208滋賀縣大津市建部大社/10.webp',
              '/gallery/0208滋賀縣大津市建部大社/11.webp',
              '/gallery/0208滋賀縣大津市建部大社/12.webp',
              '/gallery/0208滋賀縣大津市建部大社/13.webp',
              '/gallery/0208滋賀縣大津市建部大社/14.webp',
              '/gallery/0208滋賀縣大津市建部大社/15.webp',
              '/gallery/0208滋賀縣大津市建部大社/16.webp',
              '/gallery/0208滋賀縣大津市建部大社/17.webp',
              '/gallery/0208滋賀縣大津市建部大社/18.webp',
              '/gallery/0208滋賀縣大津市建部大社/19.webp',
              '/gallery/0208滋賀縣大津市建部大社/20.webp'
            ]} />
          </div>
          <div className="post-text">
            <h3 className="post-title">0208-D13.滋賀縣大津市建部大社</h3>
            
            <p>前往建部大社的途中正逢大雪降臨。列車與道路兩側的景色逐漸被白色覆蓋，河流、市街與遠處的屋頂都蒙上一層靜靜的雪。城市線條在雪中變得柔和而安靜，彷彿整個世界都放慢了節奏。</p>
            <p>行經橋上時，看見雪落在河面與堤岸之間，遠處的市景若隱若現，那一刻就像是在畫裡行走一樣，好美、好美。</p>
            <p>雪落在城市裡，帶來了一些詩意。</p>
            <p>建部大社是近江國的一宮，也是滋賀地區歷史極為悠久的重要神社。主祭神為日本武尊，是日本神話與古代傳說中的英雄人物。</p>
            <p>傳說中，日本武尊奉命遠征各地、平定叛亂，曾經走遍日本各地的古道。晚年在東征歸途中於近江一帶病逝，因此建部大社也被認為與他的靈魂鎮守之地有所關聯，成為紀念與祭祀這位英雄的重要神社。</p>
            <p>神社的歷史可追溯至古代近江國形成的早期階段。由於近江位於京都東方的重要交通要衝，許多通往東國的古道皆經過此地，因此建部大社也逐漸被視為守護交通與國土的神社。</p>
            <p>境內空間開闊，社殿端正而莊重，周圍林木環繞。厚厚的積雪覆蓋在屋簷與石階之上，使整座神社顯得更加寂靜。</p>
            <p>在古代近江國的信仰體系中，建部大社不僅是一宮，更像是象徵「東國之門」的守護神社。</p>
          
            <div className="next-post-wrapper">
              <a href="#post-44" className="next-post-btn" onClick={(e) => {
                e.preventDefault();
                document.querySelector('#post-44').scrollIntoView({ behavior: 'smooth' });
              }}>前往下一篇 ⛩️</a>
            </div>
          </div>
                </ScrollAnimatedPost>
{/* Post: 0208滋賀縣犬上郡多賀大社 */}
        <ScrollAnimatedPost id="post-44" className="post-container" style={{ marginTop: 'var(--spacing-lg)' }}>
          <div className="post-carousel">
            <IGCarousel images={[
              '/gallery/0208滋賀縣犬上郡多賀大社/1.webp',
              '/gallery/0208滋賀縣犬上郡多賀大社/2.webp',
              '/gallery/0208滋賀縣犬上郡多賀大社/3.webp',
              '/gallery/0208滋賀縣犬上郡多賀大社/4.webp',
              '/gallery/0208滋賀縣犬上郡多賀大社/5.webp',
              '/gallery/0208滋賀縣犬上郡多賀大社/6.webp',
              '/gallery/0208滋賀縣犬上郡多賀大社/7.webp',
              '/gallery/0208滋賀縣犬上郡多賀大社/8.webp',
              '/gallery/0208滋賀縣犬上郡多賀大社/9.webp'
            ]} />
          </div>
          <div className="post-text">
            <h3 className="post-title">0208-D13.滋賀縣犬上郡多賀大社</h3>
            
            <p>從JR彥根站搭乘地方巴士前往多賀大社的途中，司機爺爺見我準備在其中一站下車，便詢問是否要前往神社。他告訴我若在此地下車，需要多走兩倍以上的時間，建議直接坐到終點站會更快抵達。那份自然流露的善意讓人非常感謝。下車時，我轉向駕駛座深深鞠了一個躬，希望能把心中的謝意好好傳達。</p>
            <p>多賀大社前有一條古老的參道街。第一次近距離看到道路防結冰裝置，小小的灑水器不斷向路面灑水，防止結冰打滑，覺得新奇有趣。</p>
            <p>參拜結束後回到近江鐵道多賀大社站時，看到這條鐵道與萬華車站結為姊妹站的海報介紹，突然生出一種熟悉的親切感。</p>
            <p>這些細小的片段，讓停留在多賀的時光顯得格外溫馨、可愛。</p>
            <p>多賀大社是近江地區歷史最悠久的重要神社之一，自古被親切地稱為「お多賀さん」。主祭神為伊邪那岐命與伊邪那美命，在《古事記》與《日本書紀》中創造國土與萬物的始源神祇。</p>
            <p>神社境內最具代表性的景觀是跨越神池的太閤橋。相傳豐臣秀吉的母親曾在此祈求得子，因此秀吉後來也大力修復神社，使其在戰國至近世時期更加興盛。</p>
            <p>近江地方流傳著一句話：「伊勢參拜七度，熊野參拜三度，還要再到多賀一次。」</p>
          
            <div className="next-post-wrapper">
              <a href="#post-45" className="next-post-btn" onClick={(e) => {
                e.preventDefault();
                document.querySelector('#post-45').scrollIntoView({ behavior: 'smooth' });
              }}>前往下一篇 ⛩️</a>
            </div>
          </div>
                </ScrollAnimatedPost>
{/* Post: 0208滋賀縣米原市坂田神明宮 */}
        <ScrollAnimatedPost id="post-45" className="post-container" style={{ marginTop: 'var(--spacing-lg)' }}>
          <div className="post-carousel">
            <IGCarousel images={[
              '/gallery/0208滋賀縣米原市坂田神明宮/1.webp',
              '/gallery/0208滋賀縣米原市坂田神明宮/2.webp',
              '/gallery/0208滋賀縣米原市坂田神明宮/3.webp',
              '/gallery/0208滋賀縣米原市坂田神明宮/4.webp',
              '/gallery/0208滋賀縣米原市坂田神明宮/5.webp',
              '/gallery/0208滋賀縣米原市坂田神明宮/6.webp'
            ]} />
          </div>
          <div className="post-text">
            <h3 className="post-title">0208-D13.滋賀縣米原市坂田神明宮</h3>
            
            <p>當天在坂田站下車，踏出無人車站後便能看到社區的投開票所正在進行2026年內閣重組改選。地方會館門口掛著簡單的指示牌，居民們安靜地進出，沒有過多喧嘩。</p>
            <p>這趟旅程之中，其實已經多次看見選舉的痕跡，宣傳車在街道上巡行廣播，候選人的海報整齊地排列在公告板上，偶爾也能遇見小型的造勢活動。</p>
            <p>看著這些場景，自己彷彿也短暫地置身於當地社會的節奏之中。</p>
            <p>坂田神明宮供奉的是天照大神，屬於日本各地「神明社」信仰體系的一支，承襲伊勢神宮的傳統。</p>
            <p>坂田神明宮的歷史可追溯至中世時期，長久以來守護著近江北部的坂田一帶。境內規模不大，但氣氛樸實安靜，帶著地方古社特有的沉穩。木造社殿線條簡潔，呈現出典型神明系神社的建築風格。</p>
            <p>古代交通上，米原一帶位於近江北部的重要通道，連接中山道與北國街道，往來的旅人與商人也會在此參拜祈福。</p>
            <p>與宏大的神宮相比，坂田神明宮更像是一座靜靜守望地方的神社。在寧靜的境內空間裡，仍能感受到伊勢信仰流入各地土地後，那份延續至今的虔誠庇佑。</p>
          
            <div className="next-post-wrapper">
              <a href="#home" className="next-post-btn" onClick={(e) => {
                e.preventDefault();
                document.querySelector('#home').scrollIntoView({ behavior: 'smooth' });
              }}>回到頂部 🗻</a>
            </div>
          </div>
                </ScrollAnimatedPost>


        

        

        

        

        

        

        

        

        

        

        

        

        

        

        

        

        

        

        

        

        

        

        

        

        

        

        

        

        

        

        

        

        

        

        

        

        

        

        

        

        

        

        

        
      </div>
      </section>

      <Guestbook />

      {/* 浮動按鈕群組 */}
      
        {/* 左下角芳名帳捷徑 */}
        <button 
          className="floating-btn guestbook-left-btn"
          onClick={() => document.getElementById('guestbook')?.scrollIntoView({ behavior: 'smooth' })}
          title="前往芳名帳"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
        </button>

        <div className="floating-btn-group">

        {/* 回頂部按鈕 */}
        <button 
          className="floating-btn top-btn"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          title="回到頂部"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 19V5M5 12l7-7 7 7"/></svg>
        </button>

        {/* 下一篇按鈕 */}
        <button 
          className="floating-btn next-btn"
          onClick={() => {
            const posts = document.querySelectorAll('.post-container');
            for(let p of posts) {
              const rect = p.getBoundingClientRect();
              if (rect.top > window.innerHeight * 0.3) {
                p.scrollIntoView({ behavior: 'smooth' });
                break;
              }
            }
          }}
          title="前往下一篇"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
        </button>

        {/* 到底部按鈕 */}
        <button 
          className="floating-btn bottom-btn"
          onClick={() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' })}
          title="直接到底部"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 5v14M5 12l7 7 7-7"/></svg>
        </button>
      </div>

    </PasswordGate>
  );
}

export default App;
