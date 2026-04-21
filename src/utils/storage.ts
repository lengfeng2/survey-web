import { Survey, SurveyResponse, SurveyTemplate } from '../types';

const STORAGE_KEYS = {
  SURVEYS: 'survey_web_surveys',
  RESPONSES: 'survey_web_responses',
};

export const getSurveys = (): Survey[] => {
  const data = localStorage.getItem(STORAGE_KEYS.SURVEYS);
  return data ? JSON.parse(data) : [];
};

export const getSurveyById = (id: string): Survey | undefined => {
  const surveys = getSurveys();
  return surveys.find(survey => survey.id === id);
};

export const saveSurvey = (survey: Survey): Survey => {
  const surveys = getSurveys();
  const existingIndex = surveys.findIndex(s => s.id === survey.id);
  
  if (existingIndex >= 0) {
    surveys[existingIndex] = { ...survey, updatedAt: new Date().toISOString() };
  } else {
    surveys.push({ ...survey, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() });
  }
  
  localStorage.setItem(STORAGE_KEYS.SURVEYS, JSON.stringify(surveys));
  return survey;
};

export const deleteSurvey = (id: string): void => {
  const surveys = getSurveys().filter(survey => survey.id !== id);
  localStorage.setItem(STORAGE_KEYS.SURVEYS, JSON.stringify(surveys));
};

export const getResponses = (): SurveyResponse[] => {
  const data = localStorage.getItem(STORAGE_KEYS.RESPONSES);
  return data ? JSON.parse(data) : [];
};

export const getResponsesBySurveyId = (surveyId: string): SurveyResponse[] => {
  const responses = getResponses();
  return responses.filter(response => response.surveyId === surveyId);
};

export const saveResponse = (response: SurveyResponse): SurveyResponse => {
  const responses = getResponses();
  responses.push({ ...response, submittedAt: new Date().toISOString() });
  localStorage.setItem(STORAGE_KEYS.RESPONSES, JSON.stringify(responses));
  return response;
};

export const generateShareLink = (surveyId: string): string => {
  const baseUrl = window.location.origin;
  return `${baseUrl}/surveys/${surveyId}`;
};

export const importSurveyFromTemplate = (template: SurveyTemplate): Survey => {
  return {
    ...template.survey,
    id: generateId(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    isPublished: false,
  };
};

export const generateId = (): string => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};
