import { SurveyTemplate, QuestionType } from '../types';
import { themes } from './themes';

export const templates: SurveyTemplate[] = [
  {
    id: 'customer_satisfaction',
    title: '客户满意度调查',
    description: '用于收集客户对产品或服务的满意度反馈',
    category: '客户服务',
    thumbnail: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=customer%20satisfaction%20survey%20illustration%20with%20happy%20customers%20and%20rating%20stars&image_size=square',
    survey: {
      title: '客户满意度调查',
      description: '感谢您抽出宝贵时间填写此问卷，您的反馈对我们非常重要。',
      theme: themes[0],
      questions: [
        {
          id: 'q1',
          type: QuestionType.SINGLE_CHOICE,
          title: '您对我们的整体服务满意吗？',
          required: true,
          options: [
            { id: 'q1-1', text: '非常满意', score: 5 },
            { id: 'q1-2', text: '满意', score: 4 },
            { id: 'q1-3', text: '一般', score: 3 },
            { id: 'q1-4', text: '不满意', score: 2 },
            { id: 'q1-5', text: '非常不满意', score: 1 },
          ],
        },
        {
          id: 'q2',
          type: QuestionType.SINGLE_CHOICE,
          title: '您对产品质量的评价如何？',
          required: true,
          options: [
            { id: 'q2-1', text: '优秀', score: 5 },
            { id: 'q2-2', text: '良好', score: 4 },
            { id: 'q2-3', text: '一般', score: 3 },
            { id: 'q2-4', text: '较差', score: 2 },
            { id: 'q2-5', text: '很差', score: 1 },
          ],
        },
        {
          id: 'q3',
          type: QuestionType.MULTIPLE_CHOICE,
          title: '您最看重我们产品的哪些方面？（可多选）',
          required: true,
          options: [
            { id: 'q3-1', text: '产品质量' },
            { id: 'q3-2', text: '价格合理' },
            { id: 'q3-3', text: '售后服务' },
            { id: 'q3-4', text: '品牌信誉' },
            { id: 'q3-5', text: '创新设计' },
            { id: 'q3-6', text: '其他' },
          ],
        },
        {
          id: 'q4',
          type: QuestionType.RATING,
          title: '请为我们的客服响应速度打分',
          required: true,
          minRating: 1,
          maxRating: 5,
        },
        {
          id: 'q5',
          type: QuestionType.TEXT,
          title: '您对我们有什么建议或意见？',
          required: false,
          placeholder: '请输入您的建议...',
        },
      ],
      scoringRules: [
        {
          id: 'sr1',
          name: '高满意度',
          description: '总体满意度很高',
          minScore: 18,
          maxScore: 20,
          result: '感谢您的高度认可！我们会继续保持优质的服务。',
        },
        {
          id: 'sr2',
          name: '中等满意度',
          description: '总体满意度一般',
          minScore: 14,
          maxScore: 17,
          result: '感谢您的反馈，我们会努力改进，提供更好的服务。',
        },
        {
          id: 'sr3',
          name: '低满意度',
          description: '总体满意度较低',
          minScore: 4,
          maxScore: 13,
          result: '非常抱歉让您不满意，我们会认真分析您的反馈并积极改进。',
        },
      ],
    },
  },
  {
    id: 'employee_engagement',
    title: '员工敬业度调查',
    description: '了解员工对工作环境、企业文化和领导管理的看法',
    category: '人力资源',
    thumbnail: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=employee%20engagement%20survey%20illustration%20with%20team%20working%20together%20in%20office&image_size=square',
    survey: {
      title: '员工敬业度调查',
      description: '本次调查旨在了解您的工作感受，帮助我们改善工作环境。所有回答均为匿名。',
      theme: themes[2],
      questions: [
        {
          id: 'q1',
          type: QuestionType.SINGLE_CHOICE,
          title: '您对当前工作的整体满意度如何？',
          required: true,
          options: [
            { id: 'q1-1', text: '非常满意', score: 5 },
            { id: 'q1-2', text: '满意', score: 4 },
            { id: 'q1-3', text: '一般', score: 3 },
            { id: 'q1-4', text: '不满意', score: 2 },
            { id: 'q1-5', text: '非常不满意', score: 1 },
          ],
        },
        {
          id: 'q2',
          type: QuestionType.RATING,
          title: '您认为公司的工作氛围如何？',
          required: true,
          minRating: 1,
          maxRating: 10,
        },
        {
          id: 'q3',
          type: QuestionType.MULTIPLE_CHOICE,
          title: '您认为哪些方面最能影响工作积极性？（可多选）',
          required: true,
          options: [
            { id: 'q3-1', text: '薪资待遇' },
            { id: 'q3-2', text: '晋升机会' },
            { id: 'q3-3', text: '领导能力' },
            { id: 'q3-4', text: '团队协作' },
            { id: 'q3-5', text: '工作与生活平衡' },
            { id: 'q3-6', text: '培训发展' },
          ],
        },
        {
          id: 'q4',
          type: QuestionType.SINGLE_CHOICE,
          title: '您是否愿意向朋友推荐在本公司工作？',
          required: true,
          options: [
            { id: 'q4-1', text: '非常愿意', score: 5 },
            { id: 'q4-2', text: '愿意', score: 4 },
            { id: 'q4-3', text: '不确定', score: 3 },
            { id: 'q4-4', text: '不愿意', score: 2 },
            { id: 'q4-5', text: '非常不愿意', score: 1 },
          ],
        },
        {
          id: 'q5',
          type: QuestionType.TEXT,
          title: '您对公司有什么建议或期望？',
          required: false,
          placeholder: '请输入您的建议...',
        },
      ],
      scoringRules: [
        {
          id: 'sr1',
          name: '高敬业度',
          description: '员工敬业度很高',
          minScore: 18,
          maxScore: 26,
          result: '您的团队敬业度很高，继续保持良好的工作氛围！',
        },
        {
          id: 'sr2',
          name: '中等敬业度',
          description: '员工敬业度一般',
          minScore: 12,
          maxScore: 17,
          result: '员工敬业度处于中等水平，建议关注团队建设和沟通。',
        },
        {
          id: 'sr3',
          name: '低敬业度',
          description: '员工敬业度较低',
          minScore: 4,
          maxScore: 11,
          result: '员工敬业度较低，建议认真分析原因并采取改进措施。',
        },
      ],
    },
  },
  {
    id: 'market_research',
    title: '市场调研问卷',
    description: '用于了解消费者需求、购买行为和品牌认知',
    category: '市场调研',
    thumbnail: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=market%20research%20survey%20illustration%20with%20charts%20graphs%20and%20business%20analysis&image_size=square',
    survey: {
      title: '市场调研问卷',
      description: '我们正在进行一项市场调研，希望了解您的消费习惯和偏好。感谢您的参与！',
      theme: themes[1],
      questions: [
        {
          id: 'q1',
          type: QuestionType.SINGLE_CHOICE,
          title: '您的年龄段是？',
          required: true,
          options: [
            { id: 'q1-1', text: '18岁以下' },
            { id: 'q1-2', text: '18-25岁' },
            { id: 'q1-3', text: '26-35岁' },
            { id: 'q1-4', text: '36-45岁' },
            { id: 'q1-5', text: '46-55岁' },
            { id: 'q1-6', text: '55岁以上' },
          ],
        },
        {
          id: 'q2',
          type: QuestionType.MULTIPLE_CHOICE,
          title: '您通常通过哪些渠道了解新产品？（可多选）',
          required: true,
          options: [
            { id: 'q2-1', text: '社交媒体' },
            { id: 'q2-2', text: '电视广告' },
            { id: 'q2-3', text: '网络广告' },
            { id: 'q2-4', text: '朋友推荐' },
            { id: 'q2-5', text: '线下店铺' },
            { id: 'q2-6', text: '其他' },
          ],
        },
        {
          id: 'q3',
          type: QuestionType.SINGLE_CHOICE,
          title: '您在购买产品时最看重的因素是？',
          required: true,
          options: [
            { id: 'q3-1', text: '价格' },
            { id: 'q3-2', text: '品牌' },
            { id: 'q3-3', text: '质量' },
            { id: 'q3-4', text: '功能' },
            { id: 'q3-5', text: '外观设计' },
            { id: 'q3-6', text: '售后服务' },
          ],
        },
        {
          id: 'q4',
          type: QuestionType.RATING,
          title: '请为我们的品牌认知度打分',
          required: true,
          minRating: 1,
          maxRating: 5,
        },
        {
          id: 'q5',
          type: QuestionType.TEXT,
          title: '您希望我们推出哪些新产品或服务？',
          required: false,
          placeholder: '请输入您的想法...',
        },
      ],
      scoringRules: [],
    },
  },
  {
    id: 'event_feedback',
    title: '活动反馈问卷',
    description: '收集参与者对活动的评价和建议，用于改进未来活动',
    category: '活动管理',
    thumbnail: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=event%20feedback%20survey%20illustration%20with%20conference%20event%20and%20happy%20participants&image_size=square',
    survey: {
      title: '活动反馈问卷',
      description: '感谢您参加我们的活动！请花几分钟时间填写此问卷，帮助我们改进未来的活动。',
      theme: themes[4],
      questions: [
        {
          id: 'q1',
          type: QuestionType.SINGLE_CHOICE,
          title: '您对本次活动的整体满意度如何？',
          required: true,
          options: [
            { id: 'q1-1', text: '非常满意', score: 5 },
            { id: 'q1-2', text: '满意', score: 4 },
            { id: 'q1-3', text: '一般', score: 3 },
            { id: 'q1-4', text: '不满意', score: 2 },
            { id: 'q1-5', text: '非常不满意', score: 1 },
          ],
        },
        {
          id: 'q2',
          type: QuestionType.MULTIPLE_CHOICE,
          title: '您最喜欢活动的哪些环节？（可多选）',
          required: true,
          options: [
            { id: 'q2-1', text: '主题演讲' },
            { id: 'q2-2', text: '互动讨论' },
            { id: 'q2-3', text: '实践操作' },
            { id: 'q2-4', text: '社交交流' },
            { id: 'q2-5', text: '茶歇餐饮' },
            { id: 'q2-6', text: '礼品奖品' },
          ],
        },
        {
          id: 'q3',
          type: QuestionType.RATING,
          title: '您认为活动的组织安排如何？',
          required: true,
          minRating: 1,
          maxRating: 5,
        },
        {
          id: 'q4',
          type: QuestionType.SINGLE_CHOICE,
          title: '您是否愿意参加我们未来的活动？',
          required: true,
          options: [
            { id: 'q4-1', text: '非常愿意', score: 5 },
            { id: 'q4-2', text: '愿意', score: 4 },
            { id: 'q4-3', text: '不确定', score: 3 },
            { id: 'q4-4', text: '不愿意', score: 2 },
            { id: 'q4-5', text: '非常不愿意', score: 1 },
          ],
        },
        {
          id: 'q5',
          type: QuestionType.TEXT,
          title: '您对我们的活动有什么建议或意见？',
          required: false,
          placeholder: '请输入您的建议...',
        },
      ],
      scoringRules: [
        {
          id: 'sr1',
          name: '高满意度',
          description: '活动满意度很高',
          minScore: 16,
          maxScore: 20,
          result: '非常感谢您的高度评价！我们会继续举办更多优质活动。',
        },
        {
          id: 'sr2',
          name: '中等满意度',
          description: '活动满意度一般',
          minScore: 12,
          maxScore: 15,
          result: '感谢您的参与和反馈，我们会努力改进活动质量。',
        },
        {
          id: 'sr3',
          name: '低满意度',
          description: '活动满意度较低',
          minScore: 4,
          maxScore: 11,
          result: '非常抱歉让您不满意，我们会认真分析您的反馈并积极改进。',
        },
      ],
    },
  },
];

export const getTemplateById = (id: string): SurveyTemplate | undefined => {
  return templates.find(template => template.id === id);
};

export const getTemplatesByCategory = (category: string): SurveyTemplate[] => {
  if (category === '全部') {
    return templates;
  }
  return templates.filter(template => template.category === category);
};

export const getCategories = (): string[] => {
  const categories = new Set<string>();
  templates.forEach(template => categories.add(template.category));
  return ['全部', ...Array.from(categories)];
};
