import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import QuestionTypeSelector from '../components/QuestionTypeSelector';
import QuestionEditor from '../components/QuestionEditor';
import ThemeSelector from '../components/ThemeSelector';
import ScoringRuleEditor from '../components/ScoringRuleEditor';
import { Survey, Question, QuestionType, Theme, ScoringRule } from '../types';
import { getSurveyById, saveSurvey, generateId, generateShareLink, importSurveyFromTemplate } from '../utils/storage';
import { getThemeById } from '../data/themes';
import { getTemplateById } from '../data/templates';
import { exportSurveyToPDF, exportSurveyToExcel } from '../utils/export';

const SurveyEditor = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  
  const [survey, setSurvey] = useState<Survey | null>(null);
  const [showQuestionTypeSelector, setShowQuestionTypeSelector] = useState(false);
  const [activeTab, setActiveTab] = useState<'questions' | 'theme' | 'scoring' | 'settings'>('questions');
  const [shareModalVisible, setShareModalVisible] = useState(false);
  const [copySuccess, setCopySuccess] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  useEffect(() => {
    if (id) {
      // 检查是否是模板 ID
      const template = getTemplateById(id);
      if (template) {
        const newSurvey = importSurveyFromTemplate(template);
        setSurvey(newSurvey);
        return;
      }
      
      // 检查是否是现有问卷 ID
      const existingSurvey = getSurveyById(id);
      if (existingSurvey) {
        setSurvey({ ...existingSurvey });
      } else {
        createNewSurvey();
      }
    } else {
      createNewSurvey();
    }
  }, [id]);

  const createNewSurvey = () => {
    const newSurvey: Survey = {
      id: generateId(),
      title: '新问卷',
      description: '请输入问卷描述...',
      theme: getThemeById('default'),
      questions: [],
      scoringRules: [],
      isPublished: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setSurvey(newSurvey);
  };

  const updateSurvey = (updates: Partial<Survey>) => {
    if (survey) {
      setSurvey({ ...survey, ...updates });
    }
  };

  const handleSave = () => {
    if (survey) {
      saveSurvey(survey);
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 2000);
    }
  };

  const handlePublish = () => {
    if (survey) {
      const updatedSurvey = { ...survey, isPublished: !survey.isPublished };
      setSurvey(updatedSurvey);
      saveSurvey(updatedSurvey);
    }
  };

  const addQuestion = (type: QuestionType) => {
    if (!survey) return;

    const newQuestion: Question = {
      id: generateId(),
      type,
      title: '新问题',
      description: '',
      required: false,
      options: [],
      minRating: type === QuestionType.RATING ? 1 : undefined,
      maxRating: type === QuestionType.RATING ? 5 : type === QuestionType.SCALE ? 10 : undefined,
    };

    updateSurvey({
      questions: [...survey.questions, newQuestion],
    });
    setShowQuestionTypeSelector(false);
  };

  const updateQuestion = (questionId: string, updates: Partial<Question>) => {
    if (!survey) return;

    const updatedQuestions = survey.questions.map(q =>
      q.id === questionId ? { ...q, ...updates } : q
    );
    updateSurvey({ questions: updatedQuestions });
  };

  const deleteQuestion = (questionId: string) => {
    if (!survey) return;

    const updatedQuestions = survey.questions.filter(q => q.id !== questionId);
    updateSurvey({ questions: updatedQuestions });
  };

  const handleThemeChange = (theme: Theme) => {
    if (survey) {
      const updatedSurvey = { ...survey, theme };
      setSurvey(updatedSurvey);
      saveSurvey(updatedSurvey);
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 2000);
    }
  };

  const handleScoringRulesChange = (rules: ScoringRule[]) => {
    updateSurvey({ scoringRules: rules });
  };

  const handleExportPDF = () => {
    if (survey) {
      exportSurveyToPDF(survey);
    }
  };

  const handleExportExcel = () => {
    if (survey) {
      exportSurveyToExcel(survey);
    }
  };

  const copyShareLink = () => {
    if (survey) {
      const link = generateShareLink(survey.id);
      navigator.clipboard.writeText(link).then(() => {
        setCopySuccess(true);
        setTimeout(() => setCopySuccess(false), 2000);
      });
    }
  };

  if (!survey) {
    return (
      <div className="loading">
        <p>加载中...</p>
      </div>
    );
  }

  return (
    <div className={`survey-editor-page ${survey.theme.className}`}>
      <Navbar />
      <div className="editor-header">
        <div className="container">
          <div className="editor-header-content">
            <div className="editor-title">
              <input
                type="text"
                className="survey-title-input"
                value={survey.title}
                onChange={(e) => updateSurvey({ title: e.target.value })}
                placeholder="问卷标题"
              />
              <p className="survey-description-preview">{survey.description}</p>
            </div>
            <div className="editor-actions">
              <Link 
                to={`/surveys/${survey.id}`} 
                className="btn btn-secondary"
                target="_blank"
              >
                预览
              </Link>
              <button 
                className="btn btn-secondary"
                onClick={() => setShareModalVisible(true)}
              >
                分享
              </button>
              <button 
                className={`btn ${survey.isPublished ? 'btn-success' : 'btn-secondary'}`}
                onClick={handlePublish}
              >
                {survey.isPublished ? '取消发布' : '发布'}
              </button>
              <button 
                className={`btn btn-primary ${saveSuccess ? 'save-success' : ''}`}
                onClick={handleSave}
              >
                {saveSuccess ? '已保存!' : '保存'}
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="editor-tabs">
          <button
            className={`tab-btn ${activeTab === 'questions' ? 'active' : ''}`}
            onClick={() => setActiveTab('questions')}
          >
            问题编辑
          </button>
          <button
            className={`tab-btn ${activeTab === 'theme' ? 'active' : ''}`}
            onClick={() => setActiveTab('theme')}
          >
            主题风格
          </button>
          <button
            className={`tab-btn ${activeTab === 'scoring' ? 'active' : ''}`}
            onClick={() => setActiveTab('scoring')}
          >
            评分规则
          </button>
          <button
            className={`tab-btn ${activeTab === 'settings' ? 'active' : ''}`}
            onClick={() => setActiveTab('settings')}
          >
            问卷设置
          </button>
        </div>

        <div className="editor-content">
          {activeTab === 'questions' && (
            <div className="questions-section">
              <div className="form-group">
                <label className="form-label">问卷描述</label>
                <textarea
                  className="form-input textarea"
                  value={survey.description}
                  onChange={(e) => updateSurvey({ description: e.target.value })}
                  placeholder="请输入问卷描述，向填写者说明问卷的目的和注意事项..."
                  rows={3}
                />
              </div>

              {survey.questions.length > 0 && (
                <div className="questions-list">
                  {survey.questions.map((question, index) => (
                    <QuestionEditor
                      key={question.id}
                      question={question}
                      onUpdate={(updatedQuestion) => updateQuestion(question.id, updatedQuestion)}
                      onDelete={() => deleteQuestion(question.id)}
                    />
                  ))}
                </div>
              )}

              {showQuestionTypeSelector ? (
                <div className="question-type-selector-wrapper card">
                  <QuestionTypeSelector onSelect={addQuestion} />
                  <button 
                    className="btn btn-secondary cancel-add-btn"
                    onClick={() => setShowQuestionTypeSelector(false)}
                  >
                    取消
                  </button>
                </div>
              ) : (
                <button 
                  className="add-question-btn btn btn-primary"
                  onClick={() => setShowQuestionTypeSelector(true)}
                >
                  + 添加问题
                </button>
              )}
            </div>
          )}

          {activeTab === 'theme' && (
            <ThemeSelector 
              selectedTheme={survey.theme}
              onSelect={handleThemeChange}
            />
          )}

          {activeTab === 'scoring' && (
            <ScoringRuleEditor 
              rules={survey.scoringRules}
              onUpdate={handleScoringRulesChange}
            />
          )}

          {activeTab === 'settings' && (
            <div className="settings-section card">
              <h3>问卷设置</h3>
              <div className="form-group">
                <label className="form-checkbox">
                  <input
                    type="checkbox"
                    checked={survey.isPublished}
                    onChange={(e) => {
                      const updatedSurvey = { ...survey, isPublished: e.target.checked };
                      setSurvey(updatedSurvey);
                      saveSurvey(updatedSurvey);
                      setSaveSuccess(true);
                      setTimeout(() => setSaveSuccess(false), 2000);
                    }}
                  />
                  <span>发布问卷（发布后用户可以填写）</span>
                </label>
              </div>

              <div className="export-section">
                <h4>导出问卷</h4>
                <p className="description">
                  将当前问卷导出为不同格式，方便存档或分享。
                </p>
                <div className="export-buttons">
                  <button className="btn btn-secondary" onClick={handleExportPDF}>
                    📄 导出为 PDF
                  </button>
                  <button className="btn btn-secondary" onClick={handleExportExcel}>
                    📊 导出为 Excel
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {shareModalVisible && (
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
                  value={generateShareLink(survey.id)}
                  readOnly
                />
                <button 
                  className={`btn ${copySuccess ? 'btn-success' : 'btn-primary'}`}
                  onClick={copyShareLink}
                >
                  {copySuccess ? '已复制!' : '复制链接'}
                </button>
              </div>
              {!survey.isPublished && (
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

export default SurveyEditor;
