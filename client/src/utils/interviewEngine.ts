import { questionBank } from '../data/questionBank';
import type { QuestionCategory } from '../types';

const STOP_WORDS = new Set([
  'a',
  'an',
  'the',
  'and',
  'or',
  'but',
  'if',
  'then',
  'this',
  'that',
  'to',
  'of',
  'for',
  'in',
  'on',
  'with',
  'is',
  'are',
  'was',
  'were',
  'be',
  'by',
  'as',
  'it',
  'we',
  'you',
  'i',
  'do',
  'does',
  'did',
  'how',
  'what',
  'why',
  'when',
  'where',
  'can',
  'would',
  'should',
  'could'
]);

export function tokenize(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9+\s#.-]/g, ' ')
    .split(/\s+/)
    .filter((token) => token.length > 1 && !STOP_WORDS.has(token));
}

function frequency(tokens: string[]) {
  return tokens.reduce<Record<string, number>>((map, token) => {
    map[token] = (map[token] || 0) + 1;
    return map;
  }, {});
}

function cosineSimilarity(a: string, b: string) {
  const left = frequency(tokenize(a));
  const right = frequency(tokenize(b));
  const keys = new Set([...Object.keys(left), ...Object.keys(right)]);
  let dot = 0;
  let leftMagnitude = 0;
  let rightMagnitude = 0;

  keys.forEach((key) => {
    dot += (left[key] || 0) * (right[key] || 0);
    leftMagnitude += (left[key] || 0) ** 2;
    rightMagnitude += (right[key] || 0) ** 2;
  });

  if (!leftMagnitude || !rightMagnitude) return 0;
  return dot / (Math.sqrt(leftMagnitude) * Math.sqrt(rightMagnitude));
}

function keywordMatches(text: string, keywords: string[]) {
  const normalized = text.toLowerCase();
  return keywords.filter((keyword) => normalized.includes(keyword.toLowerCase()));
}

function tokenOverlapScore(inputTokens: Set<string>, candidateText: string) {
  const candidateTokens = Array.from(new Set(tokenize(candidateText)));
  return candidateTokens.filter((token) => inputTokens.has(token)).length;
}

export function detectCategory(text: string): QuestionCategory {
  const tokenText = tokenize(text).join(' ');
  const scores = questionBank.reduce<Record<string, number>>((map, question) => {
    const keywordScore = question.keywords.filter((keyword) => tokenText.includes(keyword.toLowerCase())).length * 4;
    const idealScore = cosineSimilarity(text, question.idealAnswer) * 10;
    map[question.category] = (map[question.category] || 0) + keywordScore + idealScore;
    return map;
  }, {});

  const winner = Object.entries(scores).sort((a, b) => b[1] - a[1])[0];
  return (winner?.[0] as QuestionCategory) || 'JavaScript';
}

export function findClosestQuestions(text: string, limit = 3) {
  const inputTokens = new Set(tokenize(text));
  return questionBank
    .map((question) => {
      const matched = keywordMatches(text, question.keywords).length;
      const categoryMatched = tokenize(question.category).some((token) => inputTokens.has(token));
      const topicOverlap = tokenOverlapScore(inputTokens, `${question.category} ${question.question} ${question.keywords.join(' ')}`);
      const similarity = cosineSimilarity(text, `${question.category} ${question.question} ${question.keywords.join(' ')} ${question.idealAnswer}`);
      return {
        question,
        score: (categoryMatched ? 30 : 0) + matched * 18 + topicOverlap * 14 + similarity * 70
      };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
}
