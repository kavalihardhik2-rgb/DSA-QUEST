import { useEffect, useState } from 'react';
import {
  BEYOND_SYLLABUS_TOPICS,
  DESCRIPTIVE_PRACTICE,
  LAB_PROGRAMS,
  QUESTIONS,
  VTU_MODULES,
} from '../content/index.ts';
import type { Question } from '../content/types.ts';
import { shuffleArray } from '../engine/shuffle.ts';
import type { VtuScheme } from '../storage/save.ts';

type ExamTab = 'modules' | 'mock' | 'descriptive' | 'labs';

type ExamProps = {
  scheme: VtuScheme | null;
  onSelectScheme: (scheme: VtuScheme) => void;
  onStartModuleQuiz: (moduleNum: 1 | 2 | 3 | 4 | 5, questions: Question[]) => void;
  onMockComplete: () => void;
  onBack: () => void;
};

function mapQuestionToModule(q: Question, scheme: VtuScheme): 1 | 2 | 3 | 4 | 5 {
  const tagged = q.syllabus.find((s) => s.scheme === scheme);
  if (tagged) return tagged.module;
  if (q.world === 'w1') return 1;
  if (q.world === 'w2') return scheme === '2022' ? 2 : 2;
  if (q.world === 'w3') return scheme === '2022' ? 2 : 3;
  if (q.world === 'w4') return scheme === '2022' ? 3 : 4;
  if (q.world === 'w5') return scheme === '2022' ? 4 : 5;
  return 5;
}

export function ExamScreen({
  scheme,
  onSelectScheme,
  onStartModuleQuiz,
  onMockComplete,
  onBack,
}: ExamProps) {
  const [tab, setTab] = useState<ExamTab>('modules');
  const [mockQuestions, setMockQuestions] = useState<(Question & { _mod: 1 | 2 | 3 | 4 | 5 })[]>([]);
  const [mockAnswers, setMockAnswers] = useState<Record<string, string>>({});
  const [mockSecondsLeft, setMockSecondsLeft] = useState(300);
  const [mockRunning, setMockRunning] = useState(false);
  const [mockSubmitted, setMockSubmitted] = useState(false);
  const [openDescIds, setOpenDescIds] = useState<Record<string, boolean>>({});
  const [checkedPoints, setCheckedPoints] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!mockRunning || mockSubmitted) return;
    const id = window.setInterval(() => {
      setMockSecondsLeft((s) => {
        if (s <= 1) {
          window.clearInterval(id);
          setMockRunning(false);
          setMockSubmitted(true);
          onMockComplete();
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [mockRunning, mockSubmitted, onMockComplete]);

  if (!scheme) {
    return (
      <main className="screen home-screen">
        <button type="button" className="back-btn" onClick={onBack}>
          ← Back to Map
        </button>
        <div className="section-title">🎓 Choose Your VTU Scheme</div>
        <p className="tagline">
          Select your syllabus scheme once. You can change it later from VTU Exam Mode.
        </p>
        <div className="result-actions">
          <button type="button" className="btn-primary" onClick={() => onSelectScheme('2022')}>
            2022 Scheme (BCS304)
          </button>
          <button type="button" className="btn-primary" onClick={() => onSelectScheme('2025')}>
            2025 Scheme (1BCS305)
          </button>
        </div>
      </main>
    );
  }

  const modules = VTU_MODULES.filter((m) => m.scheme === scheme);
  const startMock = () => {
    const mcqPool = QUESTIONS.filter((q) => q.type !== 'order' && q.options && q.options.length > 0);
    const picked = shuffleArray(mcqPool)
      .slice(0, 10)
      .map((q) => ({ ...q, _mod: mapQuestionToModule(q, scheme) }));
    setMockQuestions(picked);
    setMockAnswers({});
    setMockSecondsLeft(300);
    setMockSubmitted(false);
    setMockRunning(true);
  };

  return (
    <main className="screen map-screen">
      <div className="flex-row" style={{ justifyContent: 'space-between', flexWrap: 'wrap' }}>
        <button type="button" className="back-btn" onClick={onBack}>
          ← Back to Map
        </button>
        <div className="flex-row" style={{ flexWrap: 'wrap' }}>
          <span className="stat-chip">
            Scheme: <span>{scheme}</span> ({modules[0]?.courseCode})
          </span>
          <button
            type="button"
            className="btn-secondary"
            style={{ padding: '6px 12px', fontSize: '0.8rem' }}
            onClick={() => onSelectScheme(scheme === '2022' ? '2025' : '2022')}
          >
            Switch to {scheme === '2022' ? '2025' : '2022'}
          </button>
        </div>
      </div>

      <div className="viz-tabs" role="tablist" aria-label="VTU Exam Mode sections">
        <button
          type="button"
          className={`viz-tab${tab === 'modules' ? ' active' : ''}`}
          onClick={() => setTab('modules')}
        >
          📚 Study by Module
        </button>
        <button
          type="button"
          className={`viz-tab${tab === 'mock' ? ' active' : ''}`}
          onClick={() => setTab('mock')}
        >
          ⏱ Mock Test
        </button>
        <button
          type="button"
          className={`viz-tab${tab === 'descriptive' ? ' active' : ''}`}
          onClick={() => setTab('descriptive')}
        >
          ✍️ Descriptive Practice
        </button>
        <button
          type="button"
          className={`viz-tab${tab === 'labs' ? ' active' : ''}`}
          onClick={() => setTab('labs')}
        >
          💻 Lab Section
        </button>
      </div>

      {tab === 'modules' && (
        <div style={{ maxWidth: 1000, width: '100%', margin: '0 auto', display: 'grid', gap: '1rem' }}>
          <div className="viz-note">
            <strong>Note (needsReview):</strong> Module outline and question tags are based on the
            working outline and have not yet been verified against an official VTU syllabus PDF.
          </div>

          <div className="worlds-grid">
            {modules.map((m) => {
              const modQuestions = QUESTIONS.filter(
                (q) => mapQuestionToModule(q, scheme) === m.module,
              );
              return (
                <div key={m.module} className="world-card" style={{ cursor: 'default' }}>
                  <div className="level-num">
                    {m.courseCode} · Module {m.module}
                  </div>
                  <div className="world-name" style={{ color: 'var(--accent)', fontSize: '1rem' }}>
                    {m.title}
                  </div>
                  <div className="world-desc">{m.topics.join(' · ')}</div>
                  <button
                    type="button"
                    className="btn-primary"
                    style={{ padding: '10px 18px', fontSize: '0.85rem' }}
                    onClick={() =>
                      onStartModuleQuiz(m.module, shuffleArray(modQuestions).slice(0, 5))
                    }
                  >
                    ▶ Practise Module {m.module} (5 Qs)
                  </button>
                </div>
              );
            })}
          </div>

          <div className="viz-controls-card">
            <div className="question-category">Beyond Syllabus / Placement Prep</div>
            <p style={{ fontSize: '0.88rem', color: 'var(--muted)' }}>
              These topics appear in the Worlds game for coding interviews and placements, outside
              the core VTU {scheme} module list:
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              {BEYOND_SYLLABUS_TOPICS.map((t) => (
                <span key={t} className="stat-chip">
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}

      {tab === 'mock' && (
        <div style={{ maxWidth: 800, width: '100%', margin: '0 auto', display: 'grid', gap: '1rem' }}>
          {!mockRunning && !mockSubmitted && (
            <div className="question-card" style={{ textAlign: 'center' }}>
              <div className="section-title">Timed VTU Mock Test (10 Questions · 5 Min)</div>
              <p style={{ color: 'var(--muted)', margin: '0.75rem 0 1.25rem' }}>
                Questions are mixed across Modules 1–5. Explanations are hidden until you submit.
              </p>
              <button type="button" className="btn-primary" onClick={startMock}>
                ⚡ Start Mock Test
              </button>
            </div>
          )}

          {mockRunning && !mockSubmitted && (
            <>
              <div className="flex-row" style={{ justifyContent: 'space-between' }}>
                <span className="stat-chip">
                  Answered: <span>{Object.keys(mockAnswers).length}</span>/{mockQuestions.length}
                </span>
                <span className={`timer-display${mockSecondsLeft <= 45 ? ' urgent' : ''}`}>
                  ⏱ {Math.floor(mockSecondsLeft / 60)}:
                  {String(mockSecondsLeft % 60).padStart(2, '0')}
                </span>
              </div>
              {mockQuestions.map((q, qi) => (
                <div key={q.id} className="question-card">
                  <div className="question-category">
                    Q{qi + 1} · Module {q._mod} · {q.topic}
                  </div>
                  <div className="question-text">{q.prompt}</div>
                  {q.code && <pre className="code-block">{q.code}</pre>}
                  <div className="options-grid">
                    {(q.options || []).map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        className={`option-btn${mockAnswers[q.id] === opt.id ? ' selected-correct' : ''}`}
                        onClick={() => setMockAnswers((prev) => ({ ...prev, [q.id]: opt.id }))}
                      >
                        <span className="opt-letter">{opt.id.toUpperCase()}</span>
                        <span>{opt.text}</span>
                      </button>
                    ))}
                  </div>
                </div>
              ))}
              <button
                type="button"
                className="btn-primary"
                onClick={() => {
                  setMockRunning(false);
                  setMockSubmitted(true);
                  onMockComplete();
                }}
              >
                Submit Mock Test
              </button>
            </>
          )}

          {mockSubmitted && (
            <div className="question-card" style={{ display: 'grid', gap: '1rem' }}>
              <div className="section-title">
                Mock Test Results:{' '}
                {mockQuestions.filter((q) => mockAnswers[q.id] === q.answer).length}/
                {mockQuestions.length}
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {([1, 2, 3, 4, 5] as const).map((m) => {
                  const qs = mockQuestions.filter((q) => q._mod === m);
                  if (qs.length === 0) return null;
                  const ok = qs.filter((q) => mockAnswers[q.id] === q.answer).length;
                  return (
                    <span key={m} className="stat-chip">
                      Module {m}: <span>{ok}/{qs.length}</span>
                    </span>
                  );
                })}
              </div>
              {mockQuestions.map((q, qi) => {
                const isOk = mockAnswers[q.id] === q.answer;
                return (
                  <div key={q.id} className="viz-note">
                    <strong>
                      Q{qi + 1} ({isOk ? '✅' : '❌'} · Module {q._mod}):
                    </strong>{' '}
                    {q.explanation}
                  </div>
                );
              })}
              <button type="button" className="btn-primary" onClick={startMock}>
                ↺ Take Another Mock Test
              </button>
            </div>
          )}
        </div>
      )}

      {tab === 'descriptive' && (
        <div style={{ maxWidth: 850, width: '100%', margin: '0 auto', display: 'grid', gap: '1rem' }}>
          <div className="viz-note">
            <strong>Note (needsReview):</strong> Practice prompts and C model answers are marked for
            review against official VTU question papers.
          </div>
          {DESCRIPTIVE_PRACTICE.filter((d) => d.schemes.includes(scheme)).map((d) => (
            <div key={d.id} className="question-card">
              <div className="question-category">Module {d.module} · Descriptive</div>
              <div className="question-text">{d.prompt}</div>
              <div style={{ display: 'grid', gap: '0.4rem', marginBottom: '1rem' }}>
                {d.checkpoints.map((cp, ci) => {
                  const key = `${d.id}-${ci}`;
                  return (
                    <label key={key} style={{ display: 'flex', gap: '0.5rem', fontSize: '0.88rem', color: 'var(--muted)' }}>
                      <input
                        type="checkbox"
                        checked={Boolean(checkedPoints[key])}
                        onChange={(e) =>
                          setCheckedPoints((prev) => ({ ...prev, [key]: e.target.checked }))
                        }
                      />
                      <span>{cp}</span>
                    </label>
                  );
                })}
              </div>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => setOpenDescIds((prev) => ({ ...prev, [d.id]: !prev[d.id] }))}
              >
                {openDescIds[d.id] ? 'Hide Model C Answer' : 'Show Model C Answer'}
              </button>
              {openDescIds[d.id] && (
                <pre className="code-block" style={{ marginTop: '0.75rem' }}>
                  {d.modelAnswerC}
                </pre>
              )}
            </div>
          ))}
        </div>
      )}

      {tab === 'labs' && (
        <div style={{ maxWidth: 850, width: '100%', margin: '0 auto', display: 'grid', gap: '1rem' }}>
          <div className="viz-note">
            <strong>Note (needsReview):</strong> Lab programs are marked for review until matched to
            your official VTU lab manual list.
          </div>
          {LAB_PROGRAMS.map((lab) => (
            <div key={lab.id} className="question-card">
              <div className="question-category">VTU C Lab</div>
              <div className="world-name">{lab.title}</div>
              <p className="world-desc">{lab.objective}</p>
              <pre className="code-block">{lab.code}</pre>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}
