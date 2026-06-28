// src/App.jsx
import './App.css';

// 1. 在元件外部定義文章資料陣列（符合藍圖規劃的知識分享內容）
const articlesData = [
  {
    id: 1,
    date: '2026-06-25',
    title: 'Excel 報表自動化關鍵：Power Query 帶你擺脫日常的複製貼上',
    category: 'Excel'
  },
  {
    id: 2,
    date: '2026-06-18',
    title: '職場效率必修！三大不可錯過的生成式 AI 提示詞設計架構',
    category: 'Generative AI'
  },
  {
    id: 3,
    date: '2026-06-10',
    title: '從數據到決策：如何利用 Power BI 打造具備商業洞察力的企業儀表板',
    category: 'Power BI'
  }
];

function App() {
  return (
    <>
      {/* 1. Header 導覽列 */}
      <header>
        <div className="logo">Gino Liu｜數位生產力教育者與轉型顧問</div>
        <nav>
          <a href="#hero">首頁</a>
          <a href="#about">關於我</a>
          <a href="#courses">精選課程</a>
          <a href="#articles">知識分享</a>
          <a href="#results">成果案例</a>
          <a href="#contact">聯絡我</a>
        </nav>
      </header>

      {/* 2. Hero 主視覺區 */}
      <section id="hero">
        <div className="hero-tag">Gino Liu ｜ 數位生產力教育者與轉型顧問</div>
        <h1>科技改善工作，<br />時間留給人生。</h1>
        <p className="hero-description">
          協助個人與企業善用數位科技、資料分析與生成式 AI，提升工作效率，建立可持續成長的數位能力。
        </p>
        <a href="#contact" className="cta-button">聯絡合作</a>
      </section>

      {/* 3. About 關於我 */}
      <section id="about">
        <h2>關於 Gino</h2>
        <div className="about-container">
          <div className="about-left">
            <h3>將複雜技術轉化為工作成果的數位教練</h3>
            <p>
              我是 Gino，一位擁有 30 多年教學與 25 多年企業顧問經驗的數位生產力專家。
              我專注於協助個人與企業運用數位科技、資料分析、流程優化與生成式 AI 提升工作效率。
              我深信「學會工具，不如學會改變工作」，最大的快樂就是看見學習者突破盲點、持續成長。
            </p>
          </div>
          <div className="about-right">
            <h4>為什麼選擇 Gino？</h4>
            <ul>
              <li><strong>跨世代技術轉譯能力：</strong> 能將複雜的 Excel、Power BI、DAX 與 AI 提示詞轉化為一般人能秒懂的實務工作成果。</li>
              <li><strong>務實的落地經驗：</strong> 具備工業工程與資訊技術雙背景，拒絕空談理論，所有教學皆強調實務落地與流程優化。</li>
              <li><strong>長期陪伴與成長：</strong> 重視人與人之間的真誠信任，不只提供一次性授課，更強調方法論的建立與轉型陪伴。</li>
            </ul>
          </div>
        </div>
      </section>

      {/* 4. Courses 課程或服務 */}
      <section id="courses">
        <h2>精選課程</h2>
        <div className="courses-grid">
          <div className="course-card">
            <span className="course-badge">AI 職場應用</span>
            <h3>GAI 職場效率轉型班</h3>
            <p>專為上班族設計。不講複雜演算法，只教如何精準設計提示詞、善用生成式 AI 工具優化日常工作流程，真正實現「科技改善工作，時間留給人生」。</p>
          </div>
          <div className="course-card">
            <span className="course-badge">商業資料分析</span>
            <h3>Excel 實戰資料分析與自動化</h3>
            <p>將複雜技術變簡單！從核心函數到 Power Query 報表自動化，帶你拆解模糊數據、優化重複性工作，用數據支持商業決策，全面提升職場競爭力。</p>
          </div>
          <div className="course-card">
            <span className="course-badge">企業數位轉型</span>
            <h3>Power BI 數據視覺化實戰</h3>
            <p>專為企業主管與資料分析師打造。從零起步建立 DAX 數據建模思維，打造動態互動式儀表板，將數據轉化為具備商業洞察力的直觀成果。</p>
          </div>
        </div>
      </section>

      {/* 5. Articles 文章或知識 */}
      <section id="articles">
        <h2>精選文章</h2>
        <div className="article-list">
          {/* 使用 map 迴圈動態輸出文章 */}
          {articlesData.map((article) => (
            <div className="article-item" key={article.id}>
              <span className="article-date">{article.date}</span>
              <span className="article-category">[{article.category}]</span>
              <h3 className="article-title">{article.title}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Resources 資源 */}
      <section id="resources">
        <h2>學習資源</h2>
        
        <div className="resources-grid">
          {/* 資源 1 */}
          <div className="resource-item">
            <span className="resource-type">實用指南</span>
            <h3>職場 AI 高效提示詞大禮包</h3>
            <p>嚴選 50+ 個專為排版、資料彙總與流程優化設計的精準 Prompt 範本，複製即用，幫你把時間留給人生。</p>
            <div className="download-link">立即免費下載 ➔</div>
          </div>

          {/* 資源 2 */}
          <div className="resource-item">
            <span className="resource-type">動態範本</span>
            <h3>萬用 Excel 實戰資料分析報表</h3>
            <p>內建 Power Query 常用清洗步驟與自動化報表架構，只需匯入原始資料即可一鍵更新，拒絕重複手工複製貼上。</p>
            <div className="download-link">立即免費下載 ➔</div>
          </div>
        </div>
      </section>

     {/* 7. Results 成果 */}
      <section id="results">
        <h2>成果案例</h2>
        
        <div className="results-grid">
          {/* 成果 1 */}
          <div className="result-card">
            <div className="result-stat">30+ 年</div>
            <h3>專業成人教育教學</h3>
            <p>橫跨多個技術世代，累計培育數千名職場上班族，擅長將複雜技術架構化，轉譯為具體工作成果。</p>
          </div>

          {/* 成果 2 */}
          <div className="result-card">
            <div className="result-stat">25+ 案</div>
            <h3>企業流程自動化顧問</h3>
            <p>深入中小企業與政府機關，導入 Excel 報表優化、Power BI 決策儀表板與自動化流程，實務落地經驗豐富。</p>
          </div>

          {/* 成果 3 */}
          <div className="result-card">
            <div className="result-stat">100%</div>
            <h3>實務導向與學員滿意</h3>
            <p>堅持長期陪伴與落地實踐，教學設計完全對接職場真實問題，拒絕空談理論，深得企業訓練單位信賴。</p>
          </div>
        </div>
      </section>

      {/* 8. Contact 聯絡我 */}
      <section id="contact">
        <div className="contact-content">
          <h2>聯絡我</h2>
          <p className="contact-subtitle">
            無論是企業內訓、公開課程、數位轉型顧問諮詢，或是有任何效率提升的技術痛點，都歡迎與我聯絡！
          </p>
          
          {/* 社群與 Email 連結按鈕列 */}
          <div className="contact-links">
            <a href="mailto:your-email@gmail.com" className="contact-btn email-btn">
              🐕‍🦺信箱聯絡 (your-email@gmail.com)
            </a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="contact-btn">
              Facebook
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="contact-btn">
              LinkedIn
            </a>
            <a href="https://youtube.com" target="_blank" rel="noreferrer" className="contact-btn">
              YouTube
            </a>
          </div>
        </div>
      </section>

      {/* 9. Footer 頁尾 */}
      <footer className="site-footer">
        <p>© {new Date().getFullYear()} Gino Liu ｜ 數位生產力教育者與轉型顧問. All rights reserved.</p>
      </footer>

      {/* 9. Footer 頁尾 */}
      <footer>
        <p>© {new Date().getFullYear()} Gino Liu. All rights reserved.</p>
      </footer>
    </>
  );
}

export default App;