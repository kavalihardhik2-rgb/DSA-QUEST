import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { Question, QuestionOption, World } from '../content/types.ts';
import {
  calculateAnswerPoints,
  getTimerSeconds,
  getUrgentThreshold,
} from '../engine/scoring.ts';
import { shuffleArray } from '../engine/shuffle.ts';
import type { QuizMode } from './Map.tsx';

type QuizProps = {
  world: World;
  levelIndex: number;
  questions: Question[];
  mode: QuizMode;
  onStreakChange: (correct: boolean) => void;
  onQuestionResult: (question: Question, correct: boolean) => void;
  onFinish: (result: { correct: number; total: number; score: number }) => void;
  onExit: () => void;
  onNotify: (msg: string, type: 'info' | 'success' | 'error') => void;
};

const LETTERS = ['A', 'B', 'C', 'D'];

export function Quiz({
  world,
  levelIndex,
  questions,
  mode,
  onStreakChange,
  onQuestionResult,
  onFinish,
  onExit,
  onNotify,
}: QuizProps) {
  const [qIndex, setQIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [hearts, setHearts] = useState(3);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [orderPick, setOrderPick] = useState<string[]>([]);
  const [answered, setAnswered] = useState(false);

  const q = questions[qIndex];
  const isChallenge = mode === 'challenge';
  const [timeLeft, setTimeLeft] = useState(getTimerSeconds(q.difficulty));
  const nextBtnRef = useRef<HTMLButtonElement | null>(null);

  const shuffledOptions: QuestionOption[] = useMemo(() => {
    return shuffleArray(q.options || []);
  }, [q]);

  useEffect(() => {
    setTimeLeft(getTimerSeconds(q.difficulty));
    setSelectedId(null);
    setOrderPick([]);
    setAnswered(false);
  }, [q]);

  useEffect(() => {
    if (!isChallenge || answered) return;
    const id = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(id);
          setAnswered(true);
          setHearts((h) => Math.max(0, h - 1));
          onStreakChange(false);
          onQuestionResult(q, false);
          onNotify("⏰ Time's up!", 'error');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [isChallenge, answered, q, qIndex, onNotify, onStreakChange, onQuestionResult]);

  const selectOption = useCallback(
    (opt: QuestionOption) => {
      if (answered) return;
      if (q.type === 'order') {
        if (orderPick.includes(opt.id)) return;
        const nextPick = [...orderPick, opt.id];
        setOrderPick(nextPick);
        const expected = Array.isArray(q.answer) ? q.answer : [q.answer];
        if (nextPick.length === expected.length) {
          setAnswered(true);
          const isOk = expected.every((id, idx) => nextPick[idx] === id);
          if (isOk) {
            const bonus = isChallenge ? calculateAnswerPoints(timeLeft) : 20;
            setScore((s) => s + bonus);
            setCorrectCount((c) => c + 1);
            onStreakChange(true);
            onQuestionResult(q, true);
            onNotify(`✅ Correct! +${bonus} pts`, 'success');
          } else {
            if (isChallenge) setHearts((h) => Math.max(0, h - 1));
            onStreakChange(false);
            onQuestionResult(q, false);
            onNotify('❌ Incorrect order!', 'error');
          }
        }
        return;
      }

      setAnswered(true);
      setSelectedId(opt.id);
      if (opt.id === q.answer) {
        const bonus = isChallenge ? calculateAnswerPoints(timeLeft) : 20;
        setScore((s) => s + bonus);
        setCorrectCount((c) => c + 1);
        onStreakChange(true);
        onQuestionResult(q, true);
        onNotify(`✅ Correct! +${bonus} pts`, 'success');
      } else {
        if (isChallenge) setHearts((h) => Math.max(0, h - 1));
        onStreakChange(false);
        onQuestionResult(q, false);
        onNotify('❌ Incorrect!', 'error');
      }
    },
    [answered, q, orderPick, isChallenge, timeLeft, onNotify, onStreakChange, onQuestionResult],
  );

  const handleNext = useCallback(() => {
    if ((isChallenge && hearts <= 0) || qIndex + 1 >= questions.length) {
      onFinish({ correct: correctCount, total: questions.length, score });
    } else {
      setQIndex((i) => i + 1);
    }
  }, [isChallenge, hearts, qIndex, questions.length, onFinish, correctCount, score]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey || e.repeat) return;
      const key = e.key.toLowerCase();
      const map: Record<string, number> = { a: 0, b: 1, c: 2, d: 3, '1': 0, '2': 1, '3': 2, '4': 3 };
      if (key in map && !answered) {
        const opt = shuffledOptions[map[key]];
        if (opt) selectOption(opt);
        return;
      }
      if ((key === 'enter' || key === ' ') && answered) {
        if (e.target === nextBtnRef.current) return;
        e.preventDefault();
        handleNext();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [answered, shuffledOptions, selectOption, handleNext]);

  const handleExit = () => {
    if (window.confirm('Exit quiz? Current progress will be lost.')) {
      onExit();
    }
  };

  const diffIcon = q.difficulty === 'easy' ? '🟢' : q.difficulty === 'medium' ? '🟡' : '🔴';
  const isUrgent = isChallenge && timeLeft <= getUrgentThreshold(q.difficulty);

  return (
    <main className="screen quiz-screen">
      <div className="quiz-header">
        <button type="button" className="back-btn" onClick={handleExit}>
          ← Exit
        </button>
        <div className="quiz-meta">
          <div className="quiz-breadcrumb">
            {world.name} › {world.levelNames[levelIndex]}
          </div>
          <div className="question-progress">
            Question {qIndex + 1} of {questions.length}
          </div>
        </div>
        {isChallenge ? (
          <>
            <div className="hearts" aria-label={`Hearts: ${hearts} of 3`}>
              {[0, 1, 2].map((i) => (
                <span key={i} className={`heart${i >= hearts ? ' lost' : ''}`}>
                  ❤️
                </span>
              ))}
            </div>
            <div className={`timer-display${isUrgent ? ' urgent' : ''}`}>
              {diffIcon} {timeLeft}s
            </div>
          </>
        ) : (
          <div className="timer-display">📘 Learn Mode</div>
        )}
      </div>

      <div className="progress-q-track">
        <div
          className="progress-q-fill"
          style={{ width: `${(qIndex / questions.length) * 100}%` }}
        />
      </div>

      <div className="question-card">
        <div className="question-category">
          {q.topic} · {q.type.toUpperCase()}
        </div>
        <div className="question-text">{q.prompt}</div>
        {q.code && <pre className="code-block">{q.code}</pre>}

        {q.type === 'order' && !answered && (
          <div style={{ fontSize: '0.84rem', color: 'var(--muted)', marginBottom: '0.75rem' }}>
            Click options in order ({orderPick.length}/{(q.answer as string[]).length} selected)
            {orderPick.length > 0 && (
              <button
                type="button"
                className="back-btn"
                style={{ display: 'inline-flex', marginLeft: '0.75rem' }}
                onClick={() => setOrderPick([])}
              >
                ↺ Reset order
              </button>
            )}
          </div>
        )}

        <div className="options-grid">
          {shuffledOptions.map((opt, oi) => {
            let cls = 'option-btn';
            const pickPos = orderPick.indexOf(opt.id);
            if (answered) {
              if (q.type === 'order') {
                const expected = Array.isArray(q.answer) ? q.answer : [q.answer];
                const ok = expected.every((id, idx) => orderPick[idx] === id);
                cls += ok ? ' selected-correct' : ' selected-wrong';
              } else if (opt.id === q.answer && selectedId === opt.id) {
                cls += ' selected-correct';
              } else if (selectedId === opt.id) {
                cls += ' selected-wrong';
              } else if (opt.id === q.answer) {
                cls += ' reveal-correct';
              }
            }
            return (
              <button
                key={opt.id}
                type="button"
                className={cls}
                disabled={answered || (q.type === 'order' && pickPos >= 0)}
                onClick={() => selectOption(opt)}
              >
                <span className="opt-letter">
                  {q.type === 'order' && pickPos >= 0 ? `#${pickPos + 1}` : LETTERS[oi]}
                </span>
                <span>{opt.text}</span>
              </button>
            );
          })}
        </div>

        {answered && (
          <div className="explanation-box">
            <strong>💡 Explanation: </strong>
            {q.explanation}
          </div>
        )}
      </div>

      <div className="quiz-bottom">
        <div className="score-floating">
          Score: <span>{score}</span>
        </div>
        {answered && (
          <button ref={nextBtnRef} type="button" className="btn-primary" onClick={handleNext}>
            Next →
          </button>
        )}
      </div>
    </main>
  );
}
