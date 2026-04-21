import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { Survey } from '../types';
import { getSurveys, deleteSurvey, generateShareLink } from '../utils/storage';
import { exportSurveyToPDF, exportSurveyToExcel } from '../utils/export';

const SurveyList = () => {
  const [surveys, setSurveys] = useState<Survey[]>([]);
  const [shareModalVisible, setShareModalVisible] = useState(false);
  const [selectedSurvey, setSelectedSurvey] = useState<Survey | null>(null);
  const [copySuccess, setCopySuccess] = useState(false);

  useEffect(() => {
    loadSurveys();
  }, []);

  const loadSurveys = () => {
    setSurveys(getSurveys());
  };

  const handleDelete = (id: string) => {
    if (confirm('确定要删除这个问卷吗？此操作不可恢复。')) {
      deleteSurvey(id);
      loadSurveys();
    }
  };

  const handleShare = (survey: Survey) => {
    setSelectedSurvey(survey);
    setShareModalVisible(true);
    setCopySuccess(false);
  };

  const copyShareLink = () => {
    if (selectedSurvey) {
      const link = generateShareLink(selectedSurvey.id);
      navigator.clipboard.writeText(link).then(() => {
        setCopySuccess(true);
        setTimeout(() => setCopySuccess(false), 2000);
      });
    }
  };

  const handleExportPDF = (survey: Survey) => {
    exportSurveyToPDF(survey);
  };

  const handleExportExcel = (survey: Survey) => {
    exportSurveyToExcel(survey);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString('zh-CN');
  };

  return (
    <div className="survey-list-page">
      <Navbar />
      <div className="container">
        <div className="page-header">
          <h1 className="page-title">我的问卷</h1>
          <Link to="/surveys/new" className="btn btn-primary">
            + 创建新问卷
          </Link>
        </div>

        {surveys.length === 0 ? (
          <div className="empty-state card">
            <div className="empty-icon">📋</div>
            <h3>暂无问卷</h3>
            <p>您还没有创建任何问卷，点击下方按钮开始创建第一个问卷吧！</p>
            <Link to="/surveys/new" className="btn btn-primary">
              创建新问卷
            </Link>
          </div>
        ) : (
          <div className="survey-grid">
            {surveys.map((survey) => (
              <div key={survey.id} className="survey-card card">
                <div className="survey-card-header">
                  <h3 className="survey-title">{survey.title}</h3>
                  <span className={`status-badge ${survey.isPublished ? 'published' : 'draft'}`}>
                    {survey.isPublished ? '已发布' : '草稿'}
                  </span>
                </div>
                <p className="survey-description">{survey.description}</p>
                <div className="survey-meta">
                  <span>问题数: {survey.questions.length}</span>
                  <span>创建时间: {formatDate(survey.createdAt)}</span>
                </div>
                <div className="survey-actions">
                  <Link 
                    to={`/surveys/${survey.id}/edit`} 
                    className="btn btn-secondary btn-sm"
                  >
                    编辑
                  </Link>
                  <Link 
                    to={`/surveys/${survey.id}`} 
                    className="btn btn-secondary btn-sm"
                  >
                    预览
                  </Link>
                  <button 
                    className="btn btn-secondary btn-sm"
                    onClick={() => handleShare(survey)}
                  >
                    分享
                  </button>
                  <div className="export-dropdown">
                    <button className="btn btn-secondary btn-sm">
                      导出 ▼
                    </button>
                    <div className="export-menu">
                      <button onClick={() => handleExportPDF(survey)}>
                        导出为 PDF
                      </button>
                      <button onClick={() => handleExportExcel(survey)}>
                        导出为 Excel
                      </button>
                    </div>
                  </div>
                  <button 
                    className="btn btn-danger btn-sm"
                    onClick={() => handleDelete(survey.id)}
                  >
                    删除
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {shareModalVisible && selectedSurvey && (
        <div className="modal-overlay">
          <div className="modal-content card">
            <div className="modal-header">
              <h3>分享问卷</h3>
              <button 
                className="modal-close"
                onClick={() => setShareModalVisible(false)}
              >
                ✕
              </button>
            </div>
            <div className="modal-body">
              <p className="share-description">
                将以下链接分享给您的目标人群，他们即可在线填写问卷。
              </p>
              <div className="share-link-container">
                <input
                  type="text"
                  className="form-input share-link-input"
                  value={generateShareLink(selectedSurvey.id)}
                  readOnly
                />
                <button 
                  className={`btn ${copySuccess ? 'btn-success' : 'btn-primary'}`}
                  onClick={copyShareLink}
                >
                  {copySuccess ? '已复制!' : '复制链接'}
                </button>
              </div>
              {!selectedSurvey.isPublished && (
                <div className="share-warning">
                  ⚠️ 此问卷尚未发布，用户可能无法正常填写。请先发布问卷后再分享。
                </div>
              )}
            </div>
            <div className="modal-footer">
              <button 
                className="btn btn-secondary"
                onClick={() => setShareModalVisible(false)}
              >
                关闭
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SurveyList;
