import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { templates, getCategories, getTemplatesByCategory } from '../data/templates';
import { SurveyTemplate } from '../types';
import { importSurveyFromTemplate, saveSurvey } from '../utils/storage';

const TemplateLibrary = () => {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState('全部');
  const [selectedTemplate, setSelectedTemplate] = useState<SurveyTemplate | null>(null);

  const categories = getCategories();
  const filteredTemplates = getTemplatesByCategory(selectedCategory);

  const handleUseTemplate = (template: SurveyTemplate) => {
    const newSurvey = importSurveyFromTemplate(template);
    saveSurvey(newSurvey);
    navigate(`/surveys/${newSurvey.id}/edit`);
  };

  const handlePreviewTemplate = (template: SurveyTemplate) => {
    setSelectedTemplate(template);
  };

  const closePreview = () => {
    setSelectedTemplate(null);
  };

  return (
    <div className="template-library-page">
      <Navbar />
      <div className="container">
        <div className="page-header">
          <h1 className="page-title">模板库</h1>
          <p className="page-subtitle">
            选择一个适合您需求的模板，快速创建专业问卷
          </p>
        </div>

        <div className="category-filter">
          {categories.map((category) => (
            <button
              key={category}
              className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="templates-grid">
          {filteredTemplates.map((template) => (
            <div key={template.id} className="template-card card">
              <div className="template-thumbnail">
                {template.thumbnail ? (
                  <img 
                    src={template.thumbnail} 
                    alt={template.title}
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.style.display = 'none';
                      const parent = target.parentElement;
                      if (parent) {
                        parent.innerHTML = '<div class="template-placeholder">📋</div>';
                      }
                    }}
                  />
                ) : (
                  <div className="template-placeholder">
                    {template.id === 'customer_satisfaction' && '😊'}
                    {template.id === 'employee_engagement' && '👥'}
                    {template.id === 'market_research' && '📊'}
                    {template.id === 'event_feedback' && '🎉'}
                  </div>
                )}
              </div>
              <div className="template-content">
                <div className="template-category">{template.category}</div>
                <h3 className="template-title">{template.title}</h3>
                <p className="template-description">{template.description}</p>
                <div className="template-meta">
                  <span>{template.survey.questions.length} 个问题</span>
                  {template.survey.scoringRules.length > 0 && (
                    <span>{template.survey.scoringRules.length} 条评分规则</span>
                  )}
                </div>
              </div>
              <div className="template-actions">
                <button 
                  className="btn btn-secondary"
                  onClick={() => handlePreviewTemplate(template)}
                >
                  预览
                </button>
                <button 
                  className="btn btn-primary"
                  onClick={() => handleUseTemplate(template)}
                >
                  使用模板
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredTemplates.length === 0 && (
          <div className="empty-state card">
            <div className="empty-icon">📭</div>
            <h3>暂无模板</h3>
            <p>该分类下暂无可用模板，请尝试其他分类。</p>
          </div>
        )}
      </div>

      {selectedTemplate && (
        <div className="modal-overlay" onClick={closePreview}>
          <div className="modal-content large card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <span className="template-category">{selectedTemplate.category}</span>
                <h3>{selectedTemplate.title}</h3>
              </div>
              <button 
                className="modal-close"
                onClick={closePreview}
              >
                ✕
              </button>
            </div>
            <div className="modal-body">
              <p className="template-description">{selectedTemplate.description}</p>
              
              <div className="template-preview-section">
                <h4>问卷结构</h4>
                <div className="preview-questions">
                  {selectedTemplate.survey.questions.map((question, index) => (
                    <div key={question.id} className="preview-question">
                      <div className="preview-question-header">
                        <span className="question-number">Q{index + 1}</span>
                        <span className="question-type">{
                          question.type === 'text' ? '文本输入' :
                          question.type === 'single_choice' ? '单选题' :
                          question.type === 'multiple_choice' ? '多选题' :
                          question.type === 'rating' ? '评分题' :
                          question.type === 'scale' ? '量表题' :
                          question.type
                        }</span>
                        {question.required && (
                          <span className="required-badge">必填</span>
                        )}
                      </div>
                      <p className="preview-question-title">{question.title}</p>
                      {question.options && question.options.length > 0 && (
                        <div className="preview-options">
                          {question.options.map((option, optIndex) => (
                            <div key={option.id} className="preview-option">
                              <span className="option-index">{String.fromCharCode(65 + optIndex)}.</span>
                              <span>{option.text}</span>
                              {option.score !== undefined && (
                                <span className="option-score">({option.score} 分)</span>
                              )}
                            </div>
                          ))}
                        </div>
                      )}
                      {question.minRating !== undefined && question.maxRating !== undefined && (
                        <div className="preview-rating">
                          评分范围: {question.minRating} - {question.maxRating} 分
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {selectedTemplate.survey.scoringRules.length > 0 && (
                <div className="template-preview-section">
                  <h4>评分规则</h4>
                  <div className="preview-rules">
                    {selectedTemplate.survey.scoringRules.map((rule) => (
                      <div key={rule.id} className="preview-rule">
                        <div className="rule-header">
                          <strong>{rule.name}</strong>
                          <span className="rule-range">
                            {rule.minScore} - {rule.maxScore} 分
                          </span>
                        </div>
                        <p className="rule-description">{rule.description}</p>
                        <p className="rule-result"><strong>结果:</strong> {rule.result}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
            <div className="modal-footer">
              <button 
                className="btn btn-secondary"
                onClick={closePreview}
              >
                关闭
              </button>
              <button 
                className="btn btn-primary"
                onClick={() => {
                  handleUseTemplate(selectedTemplate);
                  closePreview();
                }}
              >
                使用此模板
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TemplateLibrary;
