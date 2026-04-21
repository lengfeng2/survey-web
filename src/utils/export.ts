import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import * as XLSX from 'xlsx';
import { Survey, SurveyResponse, QuestionType } from '../types';

export const exportSurveyToPDF = (survey: Survey): void => {
  const doc = new jsPDF();
  
  doc.setFontSize(18);
  doc.text(survey.title, 14, 22);
  
  doc.setFontSize(11);
  doc.setTextColor(100);
  doc.text(survey.description, 14, 32);
  
  const tableData: string[][] = [];
  
  survey.questions.forEach((question, index) => {
    const questionNum = `问题 ${index + 1}`;
    const questionType = getQuestionTypeName(question.type);
    const required = question.required ? '必填' : '选填';
    
    tableData.push([questionNum, `${question.title} (${questionType} - ${required})`]);
    
    if (question.options && question.options.length > 0) {
      question.options.forEach((option, optIndex) => {
        const optionText = option.score ? `${option.text} (分值: ${option.score})` : option.text;
        tableData.push(['', `  选项 ${optIndex + 1}: ${optionText}`]);
      });
    }
    
    if (question.minRating !== undefined && question.maxRating !== undefined) {
      tableData.push(['', `  评分范围: ${question.minRating} - ${question.maxRating} 分`]);
    }
    
    if (question.description) {
      tableData.push(['', `  描述: ${question.description}`]);
    }
  });
  
  autoTable(doc, {
    head: [['序号', '内容']],
    body: tableData,
    startY: 40,
    styles: { fontSize: 10 },
    headStyles: { fillColor: [24, 144, 255] },
  });
  
  if (survey.scoringRules.length > 0) {
    const scoringData: string[][] = [];
    survey.scoringRules.forEach(rule => {
      scoringData.push([
        rule.name,
        `${rule.minScore} - ${rule.maxScore} 分`,
        rule.result
      ]);
    });
    
    const finalY = (doc as any).lastAutoTable.finalY;
    doc.setFontSize(14);
    doc.text('评分规则', 14, finalY + 20);
    
    autoTable(doc, {
      head: [['规则名称', '分值范围', '结果说明']],
      body: scoringData,
      startY: finalY + 25,
      styles: { fontSize: 10 },
      headStyles: { fillColor: [24, 144, 255] },
    });
  }
  
  doc.save(`${survey.title}.pdf`);
};

export const exportSurveyToExcel = (survey: Survey): void => {
  const wb = XLSX.utils.book_new();
  
  const surveyData = [
    ['问卷标题', survey.title],
    ['问卷描述', survey.description],
    ['创建时间', survey.createdAt],
    ['是否发布', survey.isPublished ? '是' : '否'],
    [],
    ['问题列表'],
    ['序号', '问题标题', '问题类型', '是否必填', '选项/设置'],
  ];
  
  survey.questions.forEach((question, index) => {
    const row: (string | number)[] = [
      index + 1,
      question.title,
      getQuestionTypeName(question.type),
      question.required ? '是' : '否',
    ];
    
    if (question.options && question.options.length > 0) {
      const optionsText = question.options
        .map(opt => opt.score ? `${opt.text} (${opt.score}分)` : opt.text)
        .join('; ');
      row.push(optionsText);
    } else if (question.minRating !== undefined && question.maxRating !== undefined) {
      row.push(`评分范围: ${question.minRating} - ${question.maxRating} 分`);
    }
    
    surveyData.push(row);
  });
  
  if (survey.scoringRules.length > 0) {
    surveyData.push([]);
    surveyData.push(['评分规则']);
    surveyData.push(['规则名称', '分值范围', '结果说明', '描述']);
    
    survey.scoringRules.forEach(rule => {
      surveyData.push([
        rule.name,
        `${rule.minScore} - ${rule.maxScore} 分`,
        rule.result,
        rule.description,
      ]);
    });
  }
  
  const ws = XLSX.utils.aoa_to_sheet(surveyData);
  XLSX.utils.book_append_sheet(wb, ws, '问卷详情');
  
  XLSX.writeFile(wb, `${survey.title}.xlsx`);
};

export const exportResponsesToExcel = (survey: Survey, responses: SurveyResponse[]): void => {
  const wb = XLSX.utils.book_new();
  
  const headers = ['提交时间', '总分', '结果'];
  survey.questions.forEach((question, index) => {
    headers.push(`问题 ${index + 1}: ${question.title}`);
  });
  
  const responseData: (string | number | null)[][] = [headers];
  
  responses.forEach(response => {
    const row: (string | number | null)[] = [
      response.submittedAt,
      response.totalScore ?? null,
      response.result ?? null,
    ];
    
    survey.questions.forEach(question => {
      const answer = response.answers.find(a => a.questionId === question.id);
      if (answer) {
        if (Array.isArray(answer.answer)) {
          row.push(answer.answer.join(', '));
        } else {
          row.push(answer.answer);
        }
      } else {
        row.push(null);
      }
    });
    
    responseData.push(row);
  });
  
  const ws = XLSX.utils.aoa_to_sheet(responseData);
  XLSX.utils.book_append_sheet(wb, ws, '答卷数据');
  
  const statsData = [
    ['问卷统计'],
    ['问卷标题', survey.title],
    ['答卷数量', responses.length],
    [],
    ['问题统计'],
    ['问题', '类型', '答题情况'],
  ];
  
  survey.questions.forEach(question => {
    const questionResponses = responses.filter(r => 
      r.answers.some(a => a.questionId === question.id)
    );
    
    let stats = '';
    
    if (question.type === QuestionType.SINGLE_CHOICE && question.options) {
      const optionCounts = question.options.map(opt => {
        const count = questionResponses.filter(r => {
          const answer = r.answers.find(a => a.questionId === question.id);
          return answer?.answer === opt.text;
        }).length;
        return `${opt.text}: ${count}人`;
      });
      stats = optionCounts.join('; ');
    } else if (question.type === QuestionType.MULTIPLE_CHOICE && question.options) {
      const optionCounts = question.options.map(opt => {
        const count = questionResponses.filter(r => {
          const answer = r.answers.find(a => a.questionId === question.id);
          return Array.isArray(answer?.answer) && answer.answer.includes(opt.text);
        }).length;
        return `${opt.text}: ${count}人`;
      });
      stats = optionCounts.join('; ');
    } else if (question.type === QuestionType.RATING) {
      const ratings = questionResponses
        .map(r => {
          const answer = r.answers.find(a => a.questionId === question.id);
          return typeof answer?.answer === 'number' ? answer.answer : null;
        })
        .filter((r): r is number => r !== null);
      
      if (ratings.length > 0) {
        const avg = (ratings.reduce((a, b) => a + b, 0) / ratings.length).toFixed(2);
        stats = `平均评分: ${avg}, 共 ${ratings.length} 人评分`;
      } else {
        stats = '暂无评分数据';
      }
    } else {
      stats = `共 ${questionResponses.length} 人回答`;
    }
    
    statsData.push([
      question.title,
      getQuestionTypeName(question.type),
      stats,
    ]);
  });
  
  const statsWs = XLSX.utils.aoa_to_sheet(statsData);
  XLSX.utils.book_append_sheet(wb, statsWs, '统计分析');
  
  XLSX.writeFile(wb, `${survey.title}-答卷数据.xlsx`);
};

export const exportResponsesToPDF = (survey: Survey, responses: SurveyResponse[]): void => {
  const doc = new jsPDF();
  
  doc.setFontSize(18);
  doc.text(`${survey.title} - 答卷统计`, 14, 22);
  
  doc.setFontSize(11);
  doc.text(`共 ${responses.length} 份答卷`, 14, 32);
  
  const tableData: string[][] = [];
  
  responses.forEach((response, index) => {
    tableData.push([`答卷 ${index + 1}`, '']);
    tableData.push(['提交时间', response.submittedAt]);
    
    if (response.totalScore !== undefined) {
      tableData.push(['总分', response.totalScore.toString()]);
    }
    if (response.result) {
      tableData.push(['结果', response.result]);
    }
    
    response.answers.forEach(answer => {
      const question = survey.questions.find(q => q.id === answer.questionId);
      if (question) {
        let answerText = '';
        if (Array.isArray(answer.answer)) {
          answerText = answer.answer.join(', ');
        } else {
          answerText = String(answer.answer);
        }
        tableData.push([question.title, answerText]);
      }
    });
    
    tableData.push(['', '']);
  });
  
  autoTable(doc, {
    head: [['项目', '内容']],
    body: tableData,
    startY: 40,
    styles: { fontSize: 9 },
    headStyles: { fillColor: [24, 144, 255] },
  });
  
  doc.save(`${survey.title}-答卷数据.pdf`);
};

const getQuestionTypeName = (type: QuestionType): string => {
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
