import { useState } from 'react';
import { Question, QuestionType, SurveyAnswer } from '../types';

interface QuestionRendererProps {
  question: Question;
  answer?: SurveyAnswer;
  onAnswer: (answer: SurveyAnswer) => void;
  disabled?: boolean;
}

const QuestionRenderer = ({ question, answer, onAnswer, disabled = false }: QuestionRendererProps) => {
  const [textValue, setTextValue] = useState(
    answer ? (Array.isArray(answer.answer) ? answer.answer.join(', ') : String(answer.answer)) : ''
  );
  const [selectedOptions, setSelectedOptions] = useState<string[]>(
    answer ? (Array.isArray(answer.answer) ? answer.answer : [String(answer.answer)]) : []
  );
  const [ratingValue, setRatingValue] = useState<number | null>(
    answer && typeof answer.answer === 'number' ? answer.answer : null
  );

  const handleTextChange = (value: string) => {
    setTextValue(value);
    onAnswer({
      questionId: question.id,
      answer: value,
    });
  };

  const handleSingleChoice = (optionText: string) => {
    setSelectedOptions([optionText]);
    onAnswer({
      questionId: question.id,
      answer: optionText,
    });
  };

  const handleMultipleChoice = (optionText: string) => {
    const newSelected = selectedOptions.includes(optionText)
      ? selectedOptions.filter(opt => opt !== optionText)
      : [...selectedOptions, optionText];
    setSelectedOptions(newSelected);
    onAnswer({
      questionId: question.id,
      answer: newSelected,
    });
  };

  const handleRating = (value: number) => {
    setRatingValue(value);
    onAnswer({
      questionId: question.id,
      answer: value,
    });
  };

  const renderTextInput = () => (
    <textarea
      className="form-input textarea"
      value={textValue}
      onChange={(e) => handleTextChange(e.target.value)}
      placeholder={question.placeholder || '请输入您的回答...'}
      disabled={disabled}
      rows={4}
    />
  );

  const renderSingleChoice = () => (
    <div className="options-container">
      {question.options?.map((option) => (
        <label key={option.id} className="option-label">
          <input
            type="radio"
            name={`question-${question.id}`}
            checked={selectedOptions.includes(option.text)}
            onChange={() => handleSingleChoice(option.text)}
            disabled={disabled}
          />
          <span className="option-text">{option.text}</span>
        </label>
      ))}
    </div>
  );

  const renderMultipleChoice = () => (
    <div className="options-container">
      {question.options?.map((option) => (
        <label key={option.id} className="option-label">
          <input
            type="checkbox"
            checked={selectedOptions.includes(option.text)}
            onChange={() => handleMultipleChoice(option.text)}
            disabled={disabled}
          />
          <span className="option-text">{option.text}</span>
        </label>
      ))}
    </div>
  );

  const renderRating = () => {
    const minRating = question.minRating || 1;
    const maxRating = question.maxRating || 5;
    const stars = [];
    
    for (let i = minRating; i <= maxRating; i++) {
      stars.push(
        <span
          key={i}
          className={`rating-star ${ratingValue !== null && i <= ratingValue ? 'filled' : ''}`}
          onClick={() => !disabled && handleRating(i)}
        >
          ★
        </span>
      );
    }
    
    return (
      <div className="rating-container">
        <div className="rating-stars">{stars}</div>
        {ratingValue !== null && (
          <span className="rating-value">{ratingValue} 分</span>
        )}
      </div>
    );
  };

  const renderDropdown = () => (
    <select
      className="form-input"
      value={selectedOptions[0] || ''}
      onChange={(e) => handleSingleChoice(e.target.value)}
      disabled={disabled}
    >
      <option value="">请选择...</option>
      {question.options?.map((option) => (
        <option key={option.id} value={option.text}>
          {option.text}
        </option>
      ))}
    </select>
  );

  const renderDate = () => (
    <input
      type="date"
      className="form-input"
      value={textValue}
      onChange={(e) => handleTextChange(e.target.value)}
      disabled={disabled}
    />
  );

  const renderTime = () => (
    <input
      type="time"
      className="form-input"
      value={textValue}
      onChange={(e) => handleTextChange(e.target.value)}
      disabled={disabled}
    />
  );

  const renderScale = () => {
    const minRating = question.minRating || 1;
    const maxRating = question.maxRating || 10;
    const scales = [];
    
    for (let i = minRating; i <= maxRating; i++) {
      scales.push(
        <label key={i} className="scale-item">
          <input
            type="radio"
            name={`scale-${question.id}`}
            checked={ratingValue === i}
            onChange={() => handleRating(i)}
            disabled={disabled}
          />
          <span className="scale-value">{i}</span>
        </label>
      );
    }
    
    return (
      <div className="scale-container">
        <span className="scale-label min">{minRating}</span>
        <div className="scale-items">{scales}</div>
        <span className="scale-label max">{maxRating}</span>
      </div>
    );
  };

  const renderQuestionContent = () => {
    switch (question.type) {
      case QuestionType.TEXT:
        return renderTextInput();
      case QuestionType.SINGLE_CHOICE:
        return renderSingleChoice();
      case QuestionType.MULTIPLE_CHOICE:
        return renderMultipleChoice();
      case QuestionType.RATING:
        return renderRating();
      case QuestionType.DROPDOWN:
        return renderDropdown();
      case QuestionType.DATE:
        return renderDate();
      case QuestionType.TIME:
        return renderTime();
      case QuestionType.SCALE:
        return renderScale();
      default:
        return renderTextInput();
    }
  };

  return (
    <div className={`question-card card ${disabled ? 'disabled' : ''}`}>
      <div className="question-header">
        <h4 className="question-title">
          {question.title}
          {question.required && <span className="required-mark">*</span>}
        </h4>
      </div>
      {question.description && (
        <p className="question-description">{question.description}</p>
      )}
      <div className="question-content">
        {renderQuestionContent()}
      </div>
    </div>
  );
};

export default QuestionRenderer;
