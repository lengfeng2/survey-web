import { QuestionType } from '../types';

interface QuestionTypeSelectorProps {
  onSelect: (type: QuestionType) => void;
}

const questionTypes = [
  { type: QuestionType.TEXT, name: '文本输入', icon: '📝', description: '用户可以输入文字回答' },
  { type: QuestionType.SINGLE_CHOICE, name: '单选题', icon: '🔘', description: '用户从多个选项中选择一个' },
  { type: QuestionType.MULTIPLE_CHOICE, name: '多选题', icon: '☑️', description: '用户可以选择多个选项' },
  { type: QuestionType.RATING, name: '评分题', icon: '⭐', description: '用户可以进行评分' },
  { type: QuestionType.DROPDOWN, name: '下拉选择', icon: '▼', description: '用户从下拉列表中选择' },
  { type: QuestionType.DATE, name: '日期选择', icon: '📅', description: '用户选择日期' },
  { type: QuestionType.TIME, name: '时间选择', icon: '⏰', description: '用户选择时间' },
  { type: QuestionType.SCALE, name: '量表题', icon: '📊', description: '用户在量表上选择' },
];

const QuestionTypeSelector = ({ onSelect }: QuestionTypeSelectorProps) => {
  return (
    <div className="question-type-selector">
      <h3>选择问题类型</h3>
      <div className="question-type-grid">
        {questionTypes.map((item) => (
          <div
            key={item.type}
            className="question-type-card"
            onClick={() => onSelect(item.type)}
          >
            <div className="question-type-icon">{item.icon}</div>
            <div className="question-type-name">{item.name}</div>
            <div className="question-type-description">{item.description}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default QuestionTypeSelector;
