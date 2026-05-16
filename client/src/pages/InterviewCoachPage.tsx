import { useMemo, useState } from 'react';
import { Button } from '../components/Button';
import { GlassCard } from '../components/GlassCard';
import { categories, questionBank } from '../data/questionBank';
import { useSpeechRecognition } from '../hooks/useSpeechRecognition';
import { findClosestQuestions } from '../utils/interviewEngine';
import type { Difficulty, InterviewQuestion, QuestionCategory } from '../types';

type FilterCategory = QuestionCategory | 'All';
type FilterDifficulty = Difficulty | 'All';
type AnswerLanguage = 'english' | 'hinglish';

const firstQuestion = questionBank.find((question) => question.category === 'React') || questionBank[0];

function topicFromQuestion(question: InterviewQuestion) {
  return question.question
    .replace(/^Explain\s+/i, '')
    .replace(/^How would you apply\s+/i, '')
    .replace(/^Design a robust approach for\s+/i, '')
    .replace(/\s+in\s+.+?(, including tradeoffs and edge cases)?\.?$/i, '')
    .replace(/\.$/, '')
    .trim();
}

function plainMeaning(question: InterviewQuestion) {
  const topic = topicFromQuestion(question).toLowerCase();
  if (topic.includes('performance')) return 'keeping the app fast by updating only the parts that need to change';
  if (topic.includes('prioritization')) return 'choosing the most important work first';
  if (topic.includes('conflict')) return 'solving a disagreement calmly';
  if (topic.includes('error')) return 'handling problems without breaking the full app';
  if (topic.includes('testing')) return 'checking that the work behaves correctly';
  if (topic.includes('database') || topic.includes('dbms')) return 'keeping information safe and easy to find';
  if (topic.includes('system')) return 'planning how small parts work together';

  const meanings: Record<QuestionCategory, string> = {
    React: 'showing the right thing on the screen when data changes',
    Redux: 'keeping shared app data in one clear place',
    JavaScript: 'making the browser do work step by step',
    FastAPI: 'making clean API routes that receive a request and send a response',
    Python: 'solving a problem with simple readable code',
    OOP: 'putting data and actions together like one small object',
    DBMS: 'storing data neatly so we can find and update it safely',
    'HR Questions': 'answering with a small real story',
    'System Design': 'planning how all parts of an app work together'
  };
  return meanings[question.category];
}

function plainMeaningHinglish(question: InterviewQuestion) {
  const topic = topicFromQuestion(question).toLowerCase();
  if (topic.includes('performance')) return 'app ko fast rakhna, sirf zaruri parts update karna';
  if (topic.includes('prioritization')) return 'sabse important kaam pehle choose karna';
  if (topic.includes('conflict')) return 'disagreement ko calmly solve karna';
  if (topic.includes('error')) return 'problem aaye to pura app break na hone dena';
  if (topic.includes('testing')) return 'check karna ki kaam sahi behave kar raha hai';
  if (topic.includes('database') || topic.includes('dbms')) return 'data ko safe aur easy-to-find rakhna';
  if (topic.includes('system')) return 'small parts kaise saath kaam karenge ye plan karna';

  const meanings: Record<QuestionCategory, string> = {
    React: 'data change hone par screen ko sahi update karna',
    Redux: 'shared app data ko ek clear jagah rakhna',
    JavaScript: 'browser ko step by step kaam karwana',
    FastAPI: 'clean API route banana jo request le aur response de',
    Python: 'simple readable code se problem solve karna',
    OOP: 'data aur actions ko ek small object me rakhna',
    DBMS: 'data ko neatly store karna taaki find aur update safe ho',
    'HR Questions': 'ek chhoti real story ke saath answer dena',
    'System Design': 'app ke parts kaise saath kaam karenge ye plan karna'
  };
  return meanings[question.category];
}

function simpleExample(category: QuestionCategory) {
  const examples: Record<QuestionCategory, string> = {
    React: 'Imagine a light switch. When the switch changes, the room changes. In React, when data changes, the screen changes.',
    Redux: 'Imagine one class monitor keeps one list. Everyone checks the same list, so nobody gets confused.',
    JavaScript: 'Imagine ordering food. Some work happens now, and some work waits until the food is ready.',
    FastAPI: 'Imagine a help desk. You ask a question, it checks the details, and gives a clean reply.',
    Python: 'Imagine a small toolbox. You use one simple tool for one simple job.',
    OOP: 'Imagine a toy car. You press buttons outside, but you do not need to see every part inside.',
    DBMS: 'Imagine a school register. Names are kept neatly, so finding one student is fast.',
    'HR Questions': 'Tell a small story: what happened, what you did, and what became better.',
    'System Design': 'Imagine building a shop. First decide users, data, traffic, and what happens if something breaks.'
  };
  return examples[category];
}

function simpleExampleHinglish(category: QuestionCategory) {
  const examples: Record<QuestionCategory, string> = {
    React: 'Socho light switch hai. Switch change hota hai, room change hota hai. React me data change hota hai, screen change hoti hai.',
    Redux: 'Socho class me ek monitor ek list rakhta hai. Sab wahi list dekhte hain, isliye confusion nahi hota.',
    JavaScript: 'Socho food order kiya. Kuch kaam abhi hota hai, aur kuch food ready hone ke baad hota hai.',
    FastAPI: 'Socho help desk hai. Aap request dete ho, woh check karta hai, phir clean reply deta hai.',
    Python: 'Socho ek small toolbox hai. Har chhote kaam ke liye ek simple tool use hota hai.',
    OOP: 'Socho toy car hai. Aap bahar se button press karte ho, andar ke parts dekhne ki zarurat nahi.',
    DBMS: 'Socho school register hai. Names neatly rakhe hote hain, isliye kisi student ko find karna fast hota hai.',
    'HR Questions': 'Ek chhoti story bolo: kya hua, aapne kya kiya, aur result kya better hua.',
    'System Design': 'Socho ek shop banana hai. Pehle users, data, traffic, aur failure ka plan banta hai.'
  };
  return examples[category];
}

function simpleBenefit(category: QuestionCategory) {
  const benefits: Record<QuestionCategory, string> = {
    React: 'This keeps the page easy to understand and less buggy.',
    Redux: 'This keeps app data clear and shared in one place.',
    JavaScript: 'This makes the code easier to read and control.',
    FastAPI: 'This makes the API safe, clear, and easy to test.',
    Python: 'This keeps the solution short and easy to maintain.',
    OOP: 'This keeps code neat by putting related things together.',
    DBMS: 'This keeps data correct and easy to find.',
    'HR Questions': 'This shows clear thinking and real ownership.',
    'System Design': 'This makes the system easier to scale and fix.'
  };
  return benefits[category];
}

function simpleBenefitHinglish(category: QuestionCategory) {
  const benefits: Record<QuestionCategory, string> = {
    React: 'Isse page samajhna easy hota hai aur bugs kam hote hain.',
    Redux: 'Isse app ka data ek jagah clear rehta hai.',
    JavaScript: 'Isse code read aur control karna easy hota hai.',
    FastAPI: 'Isse API safe, clear, aur test karne me easy hoti hai.',
    Python: 'Isse solution short aur maintain karna easy hota hai.',
    OOP: 'Isse related code ek saath neat rehta hai.',
    DBMS: 'Isse data correct rehta hai aur find karna easy hota hai.',
    'HR Questions': 'Isse interviewer ko aapki thinking aur ownership clear dikhti hai.',
    'System Design': 'Isse system scale aur fix karna easy hota hai.'
  };
  return benefits[category];
}

function makeAnswer(question: InterviewQuestion, language: AnswerLanguage) {
  const topic = topicFromQuestion(question);
  const meaning = plainMeaning(question);

  if (language === 'hinglish') {
    return [
      `Seedha jawab: ${topic} ka matlab hai ${plainMeaningHinglish(question)}.`,
      `Example: ${simpleExampleHinglish(question.category)}`,
      `Yaad rakho: ${simpleBenefitHinglish(question.category)}`
    ].join('\n\n');
  }

  return [
    `Simple answer: ${topic} means ${meaning}.`,
    `Easy example: ${simpleExample(question.category)}`,
    `Why it matters: ${simpleBenefit(question.category)}`
  ].join('\n\n');
}

function pickQuestions(category: FilterCategory, difficulty: FilterDifficulty) {
  return questionBank.filter((question) => {
    const sameCategory = category === 'All' || question.category === category;
    const sameDifficulty = difficulty === 'All' || question.difficulty === difficulty;
    return sameCategory && sameDifficulty;
  });
}

export function InterviewCoachPage() {
  const [category, setCategory] = useState<FilterCategory>('All');
  const [difficulty, setDifficulty] = useState<FilterDifficulty>('All');
  const [questionText, setQuestionText] = useState(firstQuestion.question);
  const [heardText, setHeardText] = useState('');
  const [copied, setCopied] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [answerLanguage, setAnswerLanguage] = useState<AnswerLanguage>('english');
  const [selectedQuestionId, setSelectedQuestionId] = useState(firstQuestion.id);

  const speech = useSpeechRecognition({
    onInterim: setHeardText,
    onFinal: (text) => {
      setQuestionText(text);
      setHeardText('');
      setSelectedQuestionId('');
      setCopied(false);
    },
    onError: () => setMessage('Mic did not start. You can type the question instead.')
  });

  const question = [questionText, heardText].filter(Boolean).join(' ').trim();
  const matches = useMemo(() => (question ? findClosestQuestions(question, 5) : []), [question]);
  const selectedQuestion = questionBank.find((item) => item.id === selectedQuestionId);
  const answer = selectedQuestion ? makeAnswer(selectedQuestion, answerLanguage) : '';

  const useSampleQuestion = () => {
    const list = pickQuestions(category, difficulty);
    const next = list[Math.floor(Math.random() * list.length)] || firstQuestion;
    setQuestionText(next.question);
    setSelectedQuestionId(next.id);
    setHeardText('');
    setCopied(false);
    setMessage(null);
  };

  const copyAnswer = async () => {
    if (!answer) return;
    try {
      await navigator.clipboard.writeText(answer);
      setCopied(true);
      setMessage(null);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      setMessage('Copy did not work. Select the answer and copy it manually.');
    }
  };

  return (
    <main className="min-h-screen px-4 py-5 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">

        {message && <p className="mb-4 rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800">{message}</p>}

        <GlassCard className="overflow-hidden p-0">
          <section className="grid min-h-[38rem] lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
            <div className="border-b border-slate-200 p-4 sm:p-6 lg:border-b-0 lg:border-r">
              <div className="mb-4 grid gap-3 sm:grid-cols-2">
                <label>
                  <span className="label">Topic</span>
                  <select className="field mt-1" value={category} onChange={(event) => setCategory(event.target.value as FilterCategory)}>
                    <option value="All">Any topic</option>
                    {categories.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </label>

                <label>
                  <span className="label">Level</span>
                  <select
                    className="field mt-1"
                    value={difficulty}
                    onChange={(event) => setDifficulty(event.target.value as FilterDifficulty)}
                  >
                    <option value="All">Any level</option>
                    <option value="Easy">Easy</option>
                    <option value="Medium">Medium</option>
                    <option value="Hard">Hard</option>
                  </select>
                </label>
              </div>

              <label className="block">
                <span className="label">Question</span>
                <textarea
                  className="field mt-1 min-h-72 resize-y text-base leading-7 sm:min-h-80"
                  value={question}
                  data-testid="question-input"
                  onChange={(event) => {
                    setQuestionText(event.target.value);
                    setHeardText('');
                    setSelectedQuestionId('');
                    setCopied(false);
                  }}
                  placeholder="Example: Explain React hooks."
                />
              </label>

              <div className="mt-4 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
                <Button onClick={useSampleQuestion}>Sample</Button>
                <Button
                  variant="secondary"
                  onClick={() => {
                    setQuestionText('');
                    setHeardText('');
                    setSelectedQuestionId('');
                    setCopied(false);
                    setMessage(null);
                    void speech.start();
                  }}
                  disabled={speech.listening}
                >
                  Use mic
                </Button>
                <Button variant="secondary" onClick={speech.stop} disabled={!speech.listening}>
                  Stop
                </Button>
                <Button
                  variant="ghost"
                  onClick={() => {
                    setQuestionText('');
                    setHeardText('');
                    setSelectedQuestionId('');
                    setCopied(false);
                    setMessage(null);
                  }}
                >
                  Clear
                </Button>
              </div>

              <div className="mt-5">
                <h2 className="mb-2 text-base font-semibold text-slate-950">Matching questions</h2>
                <div className="space-y-2">
                  {matches.map(({ question: matchedQuestion }) => {
                    const selected = matchedQuestion.id === selectedQuestion?.id;
                    return (
                      <button
                        key={matchedQuestion.id}
                        data-testid="match-question"
                        className={`w-full rounded-lg border p-3 text-left text-sm leading-5 transition ${
                          selected
                            ? 'border-blue-500 bg-blue-50 text-blue-950'
                            : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                        }`}
                        type="button"
                        onClick={() => {
                          setSelectedQuestionId(matchedQuestion.id);
                          setQuestionText(matchedQuestion.question);
                          setHeardText('');
                          setCopied(false);
                        }}
                      >
                        <span className="block font-semibold">{matchedQuestion.question}</span>
                        <span className="mt-1 block text-xs text-slate-500">
                          {matchedQuestion.category} / {matchedQuestion.difficulty}
                        </span>
                      </button>
                    );
                  })}
                  {matches.length === 0 && (
                    <p className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-sm text-slate-500">
                      Type or speak a question.
                    </p>
                  )}
                </div>
              </div>
            </div>

            <div className="flex flex-col p-4 sm:p-6">
              <div className="mb-4 flex items-center justify-between gap-3">
                <div>
                  <h2 className="text-xl font-semibold text-slate-950">Answer</h2>
                  {selectedQuestion && (
                    <p className="mt-0.5 text-sm text-slate-500">
                      {selectedQuestion.category} / {selectedQuestion.difficulty}
                    </p>
                  )}
                </div>
                <Button variant="secondary" onClick={copyAnswer} disabled={!answer}>
                  {copied ? 'Copied' : 'Copy'}
                </Button>
              </div>

              <div
                className="flex-1 rounded-xl bg-slate-50 p-4 text-base leading-8 text-slate-950 ring-1 ring-inset ring-slate-200 sm:p-5"
                data-testid="answer-box"
              >
                {selectedQuestion ? (
                  answer.split('\n\n').map((line) => (
                    <p key={line} className="mb-4 last:mb-0">
                      {line}
                    </p>
                  ))
                ) : (
                  <p className="text-slate-500">Choose a matching question to see the answer.</p>
                )}
              </div>

              {selectedQuestion && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {selectedQuestion.keywords.map((keyword) => (
                    <span key={keyword} className="rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-700 ring-1 ring-inset ring-slate-200">
                      {keyword}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </section>
        </GlassCard>
      </div>

      <div className="fixed bottom-4 left-4 z-20 flex rounded-full border border-slate-200 bg-white p-1 shadow-lg shadow-slate-900/10">
        <button
          className={`min-h-10 rounded-full px-3 text-sm font-semibold transition ${
            answerLanguage === 'english' ? 'bg-slate-950 text-white' : 'text-slate-600 hover:bg-slate-100'
          }`}
          type="button"
          aria-label="Show English answer"
          onClick={() => {
            setAnswerLanguage('english');
            setCopied(false);
          }}
        >
          EN
        </button>
        <button
          className={`min-h-10 rounded-full px-3 text-sm font-semibold transition ${
            answerLanguage === 'hinglish' ? 'bg-slate-950 text-white' : 'text-slate-600 hover:bg-slate-100'
          }`}
          type="button"
          aria-label="Show Hinglish answer"
          onClick={() => {
            setAnswerLanguage('hinglish');
            setCopied(false);
          }}
        >
          HI
        </button>
      </div>
    </main>
  );
}
