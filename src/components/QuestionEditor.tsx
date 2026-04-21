import { useState } from 'react';
import { Question, QuestionType, QuestionOption } from '../types';
import { generateId } from '../utils/storage';

interface QuestionEditorProps {
  question: Question;
  onUpdate: (question: Question) => void;
  onDelete: () => void;
}

const QuestionEditor = ({ question, onUpdate, onDelete }: QuestionEditorProps) => {
  const [newOptionText, setNewOptionText] = useState('');
  const [newOptionScore, setNewOptionScore] = useState('');

  const updateQuestion = (updates: Partial<Question>) => {
    onUpdate({ ...question, ...updates });
  };

  const addOption = () => {
    if (!newOptionText.trim()) return;
    
    const newOption: QuestionOption = {
      id: generateId(),
      text: newOptionText.trim(),
      score: newOptionScore ? Number(newOptionScore) : undefined,
    };
    
    updateQuestion({
      options: [...(question.options || []), newOption],
    });
    
    setNewOptionText('');
    setNewOptionScore('');
  };

  const updateOption = (optionId: string, updates: Partial<QuestionOption>) => {
    const updatedOptions = (question.options || []).map(opt =>
      opt.id === optionId ? { ...opt, ...updates } : opt
    );
    updateQuestion({ options: updatedOptions });
  };

  const deleteOption = (optionId: string) => {
    const updatedOptions = (question.options || []).filter(opt => opt.id !== optionId);
    updateQuestion({ options: updatedOptions });
  };

  const getQuestionTypeName = (type: QuestionType) => {
    const typeNames: Record<QuestionType, string> = {
      [QuestionType.TEXT]: '文本输入',
      [QuestionType.SINGLE_CHOICE]: '单选题',
      [QuestionType.MULTIPLE_CHOICE]: '多选题',
      [QuestionType.RATING]: '评分题',
      [QuestionType.DROPDOWN]: '下拉选择',
      [QuestionType.DATE]: '日期选择',
      [QuestionType.TIME]: '时间选择',
      [QuestionType.FILE]: '文件上传',
      [QuestionType.MATRIX]: '矩阵题',
      [QuestionType.SCALE]: '量表题',
    };
    return typeNames[type] || type;
  };

  const needsOptions = [
    QuestionType.SINGLE_CHOICE,
    QuestionType.MULTIPLE_CHOICE,
    QuestionType.DROPDOWN,
  ].includes(question.type);

  const needsRatingRange = [
    QuestionType.RATING,
    QuestionType.SCALE,
  ].includes(question.type);

  return (
    <div className="question-editor card">
      <div className="question-editor-header">
        <div className="question-type-badge">
          {getQuestionTypeName(question.type)}
        </div>
        <button 
          className="btn btn-danger btn-sm"
          onClick={onDelete}
        >
          删除问题
        </button>
      </div>

      <div className="form-group">
        <label className="form-label">问题标题</label>
        <input
          type="text"
          className="form-input"
          value={question.title}
          onChange={(e) => updateQuestion({ title: e.target.value })}
          placeholder="请输入问题标题"
        />
      </div>

      <div className="form-group">
        <label className="form-label">问题描述（可选）</label>
        <input
          type="text"
          className="form-input"
          value={question.description || ''}
          onChange={(e) => updateQuestion({ description: e.target.value })}
          placeholder="请输入问题描述"
        />
      </div>

      <div className="form-group">
        <label className="form-checkbox">
          <input
            type="checkbox"
            checked={question.required}
            onChange={(e) => updateQuestion({ required: e.target.checked })}
          />
          <span>必填问题</span>
        </label>
      </div>

      {needsRatingRange && (
        <div className="form-row">
          <div className="form-group">
            <label className="form-label">最低分值</label>
            <input
              type="number"
              className="form-input"
              value={question.minRating || 1}
              onChange={(e) => updateQuestion({ minRating: Number(e.target.value) })}
              min={1}
            />
          </div>
          <div className="form-group">
            <label className="form-label">最高分值</label>
            <input
              type="number"
              className="form-input"
              value={question.maxRating || 5}
              onChange={(e) => updateQuestion({ maxRating: Number(e.target.value) })}
              min={1}
            />
          </div>
        </div>
      )}

      {question.type === QuestionType.TEXT && (
        <div className="form-group">
          <label className="form-label">占位符文本（可选）</label>
          <input
            type="text"
            className="form-input"
            value={question.placeholder || ''}
            onChange={(e) => updateQuestion({ placeholder: e.target.value })}
            placeholder="请输入占位符文本"
          />
        </div>
      )}

      {needsOptions && (
        <div className="options-editor">
          <h4>选项设置</h4>
          <div className="options-list">
            {(question.options || []).map((option, index) => (
              <div key={option.id} className="option-item">
                <span className="option-index">{index + 1}.</span>
                <input
                  type="text"
                  className="form-input"
                  value={option.text}
                  onChange={(e) => updateOption(option.id, { text: e.target.value })}
                  placeholder="选项内容"
                />
                <input
                  type="number"
                  className="form-input option-score"
                  value={option.score ?? ''}
                  onChange={(e) => updateOption(option.id, { 
                    score: e.target.value ? Number(e.target.value) : undefined 
                  })}
                  placeholder="分值"
                />
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => deleteOption(option.id)}
                >
                  删除
                </button>
              </div>
            ))}
          </div>
          <div className="add-option-row">
            <input
              type="text"
              className="form-input"
              value={newOptionText}
              onChange={(e) => setNewOptionText(e.target.value)}
              placeholder="新选项内容"
              onKeyPress={(e) => e.key === 'Enter' && addOption()}
            />
            <input
              type="number"
              className="form-input option-score"
              value={newOptionScore}
              onChange={(e) => setNewOptionScore(e.target.value)}
              placeholder="分值（可选）"
            />
            <button className="btn btn-primary" onClick={addOption}>
              添加选项
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default QuestionEditor;
