import axios from 'axios';
import { constants } from '../config/constants.js';

export const getJudge0LanguageId = (language) => {
  const languageMap = {
    PYTHON: 71,
    JAVA: 62,
    JAVASCRIPT: 63,
  };

  return languageMap[language.toUpperCase()] || null;
};

const sleep = (ms) => {
  return new Promise((resolver) => setTimeout(resolver, ms));
};

export const pollBatchResults = async (tokens) => {
  while (true) {
    const options = {
      method: 'GET',
      url: `${constants.judge0ApiUrl}/submissions/batch`,
      params: {
        tokens: tokens.join(','),
        base64_encoded: false,
        fields: '*',
      },
      headers: {
        'x-rapidapi-key': constants.rapidApiKey,
        'x-rapidapi-host': constants.rapidApiHost,
      },
    };

    const { data } = await axios.request(options);

    const results = data.submissions;

    const isAllDone = results.every((r) => r.status.id !== 1 && r.status.id !== 2);

    if (isAllDone) return results;
    await sleep(1000);
  }
};

export const submitBatch = async (submissions) => {
  const options = {
    method: 'POST',
    url: `${constants.judge0ApiUrl}/submissions/batch`,
    params: {
      base64_encoded: 'false',
    },
    headers: {
      'x-rapidapi-key': constants.rapidApiKey,
      'x-rapidapi-host': constants.rapidApiHost,
      'Content-Type': 'application/json',
    },
    data: { submissions },
  };

  const { data } = await axios.request(options);

  console.log('📤 Judge0 Submission Response:', data);

  return data;
};

export function getLanguageName(languageId) {
  const LANGUAGE_NAMES = {
    74: 'TypeScript',
    63: 'JavaScript',
    71: 'Python',
    62: 'Java',
  };

  return LANGUAGE_NAMES[languageId] || 'Unknown';
}
