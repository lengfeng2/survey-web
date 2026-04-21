import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';

const HomePage = () => {
  return (
    <div className="home-page">
      <Navbar />
      <div className="container">
        <div className="hero-section">
          <h1 className="hero-title">轻松创建专业调查问卷</h1>
          <p className="hero-description">
            功能强大、简单易用的调查问卷平台，支持多种问题类型、主题定制、
            模板快速创建，让您的调研工作事半功倍。
          </p>
          <div className="hero-actions">
            <Link to="/surveys/new" className="btn btn-primary btn-lg">
              立即创建问卷
            </Link>
            <Link to="/templates" className="btn btn-secondary btn-lg">
              浏览模板库
            </Link>
          </div>
        </div>

        <div className="features-section">
          <h2 className="section-title">核心功能</h2>
          <div className="features-grid">
            <div className="feature-card card">
              <div className="feature-icon">📝</div>
              <h3 className="feature-title">丰富的问题类型</h3>
              <p className="feature-description">
                支持文本输入、单选题、多选题、评分题、量表题等多种问题类型，
                满足各种调研场景需求。
              </p>
            </div>

            <div className="feature-card card">
              <div className="feature-icon">🎨</div>
              <h3 className="feature-title">主题风格定制</h3>
              <p className="feature-description">
                提供多种预设主题风格，让您的问卷更加专业美观，
                提升填写体验和品牌形象。
              </p>
            </div>

            <div className="feature-card card">
              <div className="feature-icon">📋</div>
              <h3 className="feature-title">热门模板库</h3>
              <p className="feature-description">
                内置客户满意度、员工敬业度、市场调研等常用模板，
                一键使用，快速创建专业问卷。
              </p>
            </div>

            <div className="feature-card card">
              <div className="feature-icon">⭐</div>
              <h3 className="feature-title">智能评分规则</h3>
              <p className="feature-description">
                支持设置评分规则和结果说明，问卷完成后自动计算总分，
                给出个性化结果反馈。
              </p>
            </div>

            <div className="feature-card card">
              <div className="feature-icon">📤</div>
              <h3 className="feature-title">多格式导出</h3>
              <p className="feature-description">
                支持将问卷和答卷数据导出为 PDF、Excel 等多种格式，
                方便数据分析和报告生成。
              </p>
            </div>

            <div className="feature-card card">
              <div className="feature-icon">🔗</div>
              <h3 className="feature-title">一键分享</h3>
              <p className="feature-description">
                生成专属分享链接，一键发送给目标人群，
                轻松收集反馈数据，实时查看填写进度。
              </p>
            </div>
          </div>
        </div>

        <div className="cta-section card">
          <h2>开始创建您的第一个问卷</h2>
          <p>
            无论是市场调研、客户反馈还是内部评估，我们都能满足您的需求。
            立即开始，体验高效便捷的问卷创建流程。
          </p>
          <div className="cta-actions">
            <Link to="/surveys/new" className="btn btn-primary btn-lg">
              创建新问卷
            </Link>
            <Link to="/surveys" className="btn btn-secondary btn-lg">
              查看我的问卷
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
