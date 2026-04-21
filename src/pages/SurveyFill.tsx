import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import QuestionRenderer from '../components/QuestionRenderer';
import { Survey, SurveyResponse, SurveyAnswer } from '../types';
import { getSurveyById, saveResponse, generateId } from '../utils/storage';

const SurveyFill = () => {
  const { id } = useParams<{ id: string }>();
  
  const [survey, setSurvey] = useState<Survey | null>(null);
  const [answers, setAnswers] = useState<SurveyAnswer[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [totalScore, setTotalScore] = useState<number | null>(null);
  const [result, setResult] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      const existingSurvey = getSurveyById(id);
      if (existingSurvey) {
        setSurvey(existingSurvey);
      }
    }
    setLoading(false);
  }, [id]);

  const handleAnswer = (answer: SurveyAnswer) => {
    setAnswers(prev => {
      const existingIndex = prev.findIndex(a => a.questionId === answer.questionId);
      if (existingIndex >= 0) {
        const updated = [...prev];
        updated[existingIndex] = answer;
        return updated;
      }
      return [...prev, answer];
    });
  };

  const validateAnswers = (): boolean => {
    if (!survey) return false;

    const missingRequired = survey.questions.filter(
      q => q.required && !answers.some(a => a.questionId === q.id)
    );

    if (missingRequired.length > 0) {
      alert(`请填写所有必填问题。还有 ${missingRequired.length} 个必填问题未填写。`);
      return false;
    }

    return true;
  };

  const calculateScore = (): number => {
    if (!survey) return 0;

    let score = 0;

    answers.forEach(answer => {
      const question = survey.questions.find(q => q.id === answer.questionId);
      if (!question) return;

      // 处理评分题和量表题
      if (question.type === 'rating' || question.type === 'scale') {
        if (typeof answer.answer === 'number') {
          score += answer.answer;
        }
      }

      // 处理单选题
      if (question.type === 'single_choice' && question.options) {
        const selectedOption = question.options.find(opt => opt.text === answer.answer);
        if (selectedOption?.score !== undefined) {
          score += selectedOption.score;
        }
      }

      // 处理多选题（累加选中选项的分数）
      if (question.type === 'multiple_choice' && question.options) {
        const selectedAnswers = Array.isArray(answer.answer) ? answer.answer : [answer.answer];
        selectedAnswers.forEach(answerText => {
          const selectedOption = question.options?.find(opt => opt.text === answerText);
          if (selectedOption?.score !== undefined) {
            score += selectedOption.score;
          }
        });
      }
    });

    return score;
  };

  const getResult = (score: number): string | null => {
    if (!survey || survey.scoringRules.length === 0) return null;

    const matchingRule = survey.scoringRules.find(
      rule => score >= rule.minScore && score <= rule.maxScore
    );

    return matchingRule?.result || null;
  };

  const handleSubmit = () => {
    if (!validateAnswers() || !survey) return;

    const score = calculateScore();
    const resultText = getResult(score);

    const response: SurveyResponse = {
      id: generateId(),
      surveyId: survey.id,
      answers: [...answers],
      totalScore: score,
      result: resultText || undefined,
      submittedAt: new Date().toISOString(),
    };

    saveResponse(response);

    setTotalScore(score);
    setResult(resultText);
    setSubmitted(true);
  };

  const handleReset = () => {
    setAnswers([]);
    setSubmitted(false);
    setTotalScore(null);
    setResult(null);
  };

  if (loading) {
    return (
      <div className="loading">
        <p>加载中...</p>
      </div>
    );
  }

  if (!survey) {
    return (
      <div className="survey-fill-page">
        <Navbar />
        <div className="container">
          <div className="empty-state card">
            <div className="empty-icon">❌</div>
            <h3>问卷不存在</h3>
            <p>您访问的问卷不存在或已被删除。</p>
            <Link to="/" className="btn btn-primary">
              返回首页
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (!survey.isPublished && !submitted) {
    return (
      <div className="survey-fill-page">
        <Navbar />
        <div className="container">
          <div className="empty-state card">
            <div className="empty-icon">🔒</div>
            <h3>问卷未发布</h3>
            <p>此问卷尚未发布，暂时无法填写。</p>
            <Link to="/" className="btn btn-primary">
              返回首页
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`survey-fill-page ${survey.theme.className}`}>
      <Navbar />
      <div className="container">
        {submitted ? (
          <div className="submission-result card">
            <div className="result-icon">✅</div>
            <h2>提交成功！</h2>
            <p className="result-description">
              感谢您完成此问卷，您的回答已成功提交。
            </p>
            
            {totalScore !== null && (
              <div className="score-display">
                <h3>您的得分</h3>
                <div className="score-value">{totalScore}</div>
              </div>
            )}
            
            {result && (
              <div className="result-message card">
                <h4>结果说明</h4>
                <p>{result}</p>
              </div>
            )}

            <div className="result-actions">
              <button className="btn btn-secondary" onClick={handleReset}>
                重新填写
              </button>
              <Link to="/" className="btn btn-primary">
                返回首页
              </Link>
            </div>
          </div>
        ) : (
          <>
            <div className="survey-header card">
              <h1 className="survey-title">{survey.title}</h1>
              <p className="survey-description">{survey.description}</p>
              <div className="survey-meta">
                <span>共 {survey.questions.length} 个问题</span>
                <span>
                  必填问题: {survey.questions.filter(q => q.required).length} 个
                </span>
              </div>
            </div>

            <div className="questions-container">
              {survey.questions.map((question, index) => (
                <div key={question.id} className="question-wrapper">
                  <div className="question-number">
                    问题 {index + 1} / {survey.questions.length}
                  </div>
                  <QuestionRenderer
                    question={question}
                    answer={answers.find(a => a.questionId === question.id)}
                    onAnswer={handleAnswer}
                  />
                </div>
              ))}
            </div>

            <div className="submit-section">
              <button className="btn btn-primary btn-lg" onClick={handleSubmit}>
                提交问卷
              </button>
              <button className="btn btn-secondary" onClick={handleReset}>
                重置
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default SurveyFill;
