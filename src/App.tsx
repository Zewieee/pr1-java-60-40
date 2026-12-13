import React, { useEffect, useState } from 'react';
import {
  BookOpen,
  ClipboardCheck,
  Code2,
  FileCode2,
  Layers,
  LayoutDashboard,
  Menu,
  Moon,
  Sun,
  Timer,
  X
} from 'lucide-react';
import { ESSAYS, FLASHCARDS, MCQS, TUTORIALS } from './data';
import { ExamAttemptRecord, StudyProgress, ViewTab } from './types';
import { DEFAULT_PROGRESS, loadProgress, saveProgress } from './utils/storage';
import { ChaptersView } from './components/ChaptersView';
import { DashboardView } from './components/DashboardView';
import { EssayPracticeView } from './components/EssayPracticeView';
import { ExamSimulatorView } from './components/ExamSimulatorView';
import { FlashcardsView } from './components/FlashcardsView';
import { McqPracticeView } from './components/McqPracticeView';
import { TutorialsView } from './components/TutorialsView';

export const App: React.FC = () => {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    return (localStorage.getItem('pr1_theme') as 'dark' | 'light') || 'dark';
  });
  const [activeTab, setActiveTab] = useState<ViewTab>('dashboard');
  const [selectedChapterId, setSelectedChapterId] = useState<number>(1);
  const [mcqInitialFilter, setMcqInitialFilter] = useState<number | 'all' | 'wrong' | 'past'>('all');
  const [essayInitialFilter, setEssayInitialFilter] = useState<number | 'all'>('all');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [progress, setProgress] = useState<StudyProgress>(() => loadProgress());

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('pr1_theme', theme);
  }, [theme]);

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  // Live 60/40 readiness gauge metrics
  const mcqCorrectCount = Object.values(progress.mcqHistory).filter((x) => x.correct).length;
  const mcqMasteryPct = Math.round((mcqCorrectCount / MCQS.length) * 100);
  const essayMaxAll = ESSAYS.reduce((s, e) => s + e.maxPoints, 0);
  const essayEarnedAll = Object.values(progress.essayScores).reduce((s, x) => s + x.earned, 0);
  const essayMasteryPct = essayMaxAll > 0 ? Math.round((essayEarnedAll / essayMaxAll) * 100) : 0;

  const handleNavigate = (tab: ViewTab, chapterId?: number) => {
    setActiveTab(tab);
    setMobileMenuOpen(false);
    if (chapterId !== undefined) {
      if (tab === 'chapters') setSelectedChapterId(chapterId);
      if (tab === 'mcq') setMcqInitialFilter(chapterId);
      if (tab === 'essay') setEssayInitialFilter(chapterId);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRecordMcqAnswer = (questionId: string, selectedIndex: number, isCorrect: boolean) => {
    setProgress((prev) => {
      const prevEntry = prev.mcqHistory[questionId];
      const nextWrong = isCorrect
        ? prev.wrongMcqIds.filter((id) => id !== questionId)
        : prev.wrongMcqIds.includes(questionId)
          ? prev.wrongMcqIds
          : [...prev.wrongMcqIds, questionId];

      return {
        ...prev,
        mcqHistory: {
          ...prev.mcqHistory,
          [questionId]: {
            selected: selectedIndex,
            correct: isCorrect,
            attempts: (prevEntry?.attempts || 0) + 1
          }
        },
        wrongMcqIds: nextWrong
      };
    });
  };

  const handleToggleChapterDone = (id: number) => {
    setProgress((prev) => ({
      ...prev,
      completedChapters: prev.completedChapters.includes(id)
        ? prev.completedChapters.filter((x) => x !== id)
        : [...prev.completedChapters, id]
    }));
  };

  const handleSaveDraft = (essayId: string, text: string) => {
    setProgress((prev) => ({
      ...prev,
      essayDrafts: {
        ...prev.essayDrafts,
        [essayId]: text
      }
    }));
  };

  const handleUpdateRubric = (essayId: string, checkedIds: string[], earned: number, max: number) => {
    setProgress((prev) => ({
      ...prev,
      essayScores: {
        ...prev.essayScores,
        [essayId]: { checkedIds, earned, max }
      }
    }));
  };

  const handleToggleKnownCard = (cardId: string) => {
    setProgress((prev) => ({
      ...prev,
      knownFlashcards: prev.knownFlashcards.includes(cardId)
        ? prev.knownFlashcards.filter((id) => id !== cardId)
        : [...prev.knownFlashcards, cardId]
    }));
  };

  const handleToggleTutorialDone = (tutId: string) => {
    setProgress((prev) => {
      const cur = prev.doneTutorials || [];
      return {
        ...prev,
        doneTutorials: cur.includes(tutId) ? cur.filter((id) => id !== tutId) : [...cur, tutId]
      };
    });
  };

  const handleSaveExamAttempt = (record: ExamAttemptRecord) => {
    setProgress((prev) => ({
      ...prev,
      examHistory: [record, ...prev.examHistory]
    }));
  };

  const navItems: { id: ViewTab; label: string; icon: React.ReactNode; badge: string }[] = [
    {
      id: 'dashboard',
      label: 'Tổng quan 60/40',
      icon: <LayoutDashboard size={17} />,
      badge: `${progress.completedChapters.length}/12`
    },
    {
      id: 'chapters',
      label: '12 Chương & Bẫy thi',
      icon: <BookOpen size={17} />,
      badge: '12'
    },
    {
      id: 'tutorials',
      label: 'Giải 12 Tut & Mẹo nhớ',
      icon: <FileCode2 size={17} />,
      badge: `${(progress.doneTutorials || []).length}/${TUTORIALS.length}`
    },
    {
      id: 'mcq',
      label: 'Trắc nghiệm (60%)',
      icon: <ClipboardCheck size={17} />,
      badge: `${mcqCorrectCount}/${MCQS.length}`
    },
    {
      id: 'essay',
      label: 'Tự luận & Code (40%)',
      icon: <Code2 size={17} />,
      badge: `${Object.keys(progress.essayScores).length}/${ESSAYS.length}`
    },
    {
      id: 'exam',
      label: 'Thi thử 60/40',
      icon: <Timer size={17} />,
      badge: '60/40'
    },
    {
      id: 'flashcards',
      label: 'Flashcards nhanh',
      icon: <Layers size={17} />,
      badge: `${progress.knownFlashcards.length}/${FLASHCARDS.length}`
    }
  ];

  return (
    <>
      {/* Mobile Header */}
      <header className="mobile-topbar">
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}>
          <button
            type="button"
            className="btn"
            style={{ padding: '7px 9px', minHeight: 38 }}
            onClick={() => setMobileMenuOpen((o) => !o)}
            aria-label="Toggle navigation"
          >
            {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
          <div style={{ minWidth: 0 }}>
            <div className="font-mono" style={{ fontSize: 10, color: 'var(--accent)', fontWeight: 700, whiteSpace: 'nowrap' }}>
              TN {mcqMasteryPct}% · TL {essayMasteryPct}%
            </div>
            <div style={{ fontWeight: 700, fontSize: 14.5, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              Java 12 Chương
            </div>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexShrink: 0 }}>
          <button
            type="button"
            className={`btn ${activeTab === 'tutorials' ? 'btn-primary' : ''}`}
            style={{ padding: '7px 9px', fontSize: 12, minHeight: 38 }}
            onClick={() => handleNavigate('tutorials')}
          >
            <FileCode2 size={15} />
            <span>Tut</span>
          </button>
          <button
            type="button"
            className={`btn ${activeTab === 'flashcards' ? 'btn-primary' : ''}`}
            style={{ padding: '7px 9px', fontSize: 12, minHeight: 38 }}
            onClick={() => handleNavigate('flashcards')}
          >
            <Layers size={15} />
            <span>Thẻ</span>
          </button>
          <button
            type="button"
            className="btn"
            style={{ padding: '7px 9px', minHeight: 38 }}
            onClick={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          </button>
        </div>
      </header>

      <div className="app-shell">
        {mobileMenuOpen && (
          <div
            className="mobile-backdrop"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />
        )}
        {/* Sidebar */}
        <aside className={`sidebar ${mobileMenuOpen ? 'open' : ''}`}>
          <div className="brand-box">
            <div className="brand-eyebrow">HANU FIT · PR1 BENCH</div>
            <div className="brand-title">Java 12 Chương</div>
            <div className="brand-sub">Bám sát Lecture 1–12 &amp; Tutorial 1–12</div>
          </div>

          {/* 60 / 40 Split Gauge (Signature Visual Anchor) */}
          <div className="split-gauge">
            <div className="split-gauge-head">
              <span>TỈ LỆ ĐỀ THI</span>
              <span style={{ color: 'var(--ink)' }}>60% TN / 40% TL</span>
            </div>
            <div className="split-bar" title="60% Trắc nghiệm · 40% Tự luận">
              <div className="split-seg-mcq">
                <div className="split-fill-mcq" style={{ width: `${mcqMasteryPct}%` }} />
              </div>
              <div className="split-seg-essay">
                <div className="split-fill-essay" style={{ width: `${essayMasteryPct}%` }} />
              </div>
            </div>
            <div className="split-nums">
              <span style={{ color: 'var(--accent)' }}>
                TN <strong>{mcqMasteryPct}%</strong>
              </span>
              <span style={{ color: 'var(--cyan)' }}>
                TL <strong>{essayMasteryPct}%</strong>
              </span>
            </div>
          </div>

          <nav className="nav-list">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`nav-btn ${activeTab === item.id ? 'active' : ''}`}
                onClick={() => {
                  if (item.id === 'mcq' && activeTab !== 'mcq') setMcqInitialFilter('all');
                  if (item.id === 'essay' && activeTab !== 'essay') setEssayInitialFilter('all');
                  handleNavigate(item.id);
                }}
              >
                <span className="nav-btn-left">
                  {item.icon}
                  <span>{item.label}</span>
                </span>
                <span className="nav-badge">{item.badge}</span>
              </button>
            ))}
          </nav>

          <div className="sidebar-footer">
            <button
              type="button"
              className="theme-toggle-btn"
              onClick={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
            >
              {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
              {theme === 'dark' ? 'Chế độ Giấy sáng (Paper)' : 'Chế độ Đêm (Blueprint)'}
            </button>
            <div className="font-mono" style={{ fontSize: 10.5, color: 'var(--ink-dim)', textAlign: 'center' }}>
              Dữ liệu tự lưu cục bộ (localStorage)
            </div>
          </div>
        </aside>

        {/* Main Workspace */}
        <main className="main-content">
          {activeTab === 'dashboard' && (
            <DashboardView
              progress={progress}
              onNavigate={handleNavigate}
              onOpenWrongMcqs={() => {
                setMcqInitialFilter('wrong');
                handleNavigate('mcq');
              }}
              onOpenPastExam={() => {
                setMcqInitialFilter('past');
                handleNavigate('mcq');
              }}
              onResetProgress={() => setProgress(DEFAULT_PROGRESS)}
            />
          )}

          {activeTab === 'chapters' && (
            <ChaptersView
              selectedChapterId={selectedChapterId}
              onSelectChapter={(id) => {
                setSelectedChapterId(id);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              progress={progress}
              onToggleChapterDone={handleToggleChapterDone}
              onJumpPractice={(tab, chId) => handleNavigate(tab, chId)}
            />
          )}

          {activeTab === 'tutorials' && (
            <TutorialsView
              progress={progress}
              onToggleTutorialDone={handleToggleTutorialDone}
            />
          )}

          {activeTab === 'mcq' && (
            <McqPracticeView
              initialChapterFilter={mcqInitialFilter}
              progress={progress}
              onRecordAnswer={handleRecordMcqAnswer}
            />
          )}

          {activeTab === 'essay' && (
            <EssayPracticeView
              initialChapterFilter={essayInitialFilter}
              progress={progress}
              onSaveDraft={handleSaveDraft}
              onUpdateRubric={handleUpdateRubric}
            />
          )}

          {activeTab === 'exam' && (
            <ExamSimulatorView
              onRecordMcqAnswer={handleRecordMcqAnswer}
              onSaveExamAttempt={handleSaveExamAttempt}
            />
          )}

          {activeTab === 'flashcards' && (
            <FlashcardsView progress={progress} onToggleKnown={handleToggleKnownCard} />
          )}
        </main>
      </div>

      {/* Mobile Bottom Tab Bar */}
      <nav className="mobile-bottom-nav" aria-label="Điều hướng chính">
        {(
          [
            { id: 'dashboard', label: 'Tổng quan', icon: <LayoutDashboard size={19} /> },
            { id: 'chapters', label: '12 Chương', icon: <BookOpen size={19} /> },
            { id: 'mcq', label: 'TN 60%', icon: <ClipboardCheck size={19} /> },
            { id: 'essay', label: 'TL 40%', icon: <Code2 size={19} /> },
            { id: 'exam', label: 'Thi 60/40', icon: <Timer size={19} /> }
          ] as { id: ViewTab; label: string; icon: React.ReactNode }[]
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            className={`mobile-tab-btn ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => {
              if (tab.id === 'mcq' && activeTab !== 'mcq') setMcqInitialFilter('all');
              if (tab.id === 'essay' && activeTab !== 'essay') setEssayInitialFilter('all');
              handleNavigate(tab.id);
            }}
          >
            {tab.icon}
            <span>{tab.label}</span>
          </button>
        ))}
      </nav>
    </>
  );
};

export default App;
