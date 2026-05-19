import { useState, useCallback, useEffect } from 'react';
import type { View, LoadingState, Repo, Toast, SavedReview } from './types';
import { getReviews, saveReview, addKarmaTransaction } from './services/persistence';
import { getSupabaseReviews, saveSupabaseReview, addSupabaseKarmaTransaction } from './services/supabase-persistence';
import { isSupabaseConfigured } from './services/supabase';
import { AuthProvider, useAuth } from './context/AuthContext';
import { AuthView } from './components/AuthView';
import { DashboardView } from './components/DashboardView';
import { SubmissionView } from './components/SubmissionView';
import { Hovercard } from './components/Hovercard';
import { ToastContainer } from './components/ToastContainer';
import { FlowerLoader } from './components/FlowerLoader';

const useSupabase = isSupabaseConfigured() && import.meta.env.VITE_AUTH_MOCK !== 'true';

function AppContent() {
  const { user, isAuthenticated, isLoading: authLoading, login, prefs, updatePrefs } = useAuth();
  const [view, setView] = useState<View>(isAuthenticated ? "dashboard" : "auth");
  const [loading, setLoading] = useState<LoadingState>(false);
  const [selectedRepo, setSelectedRepo] = useState<Repo | null>(null);
  const [hoverPos, _setHoverPos] = useState<{ x: number; y: number } | null>(null);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [gridLoading, setGridLoading] = useState(false);
  const [reviews, setReviews] = useState<SavedReview[]>([]);
  const [dataLoading, setDataLoading] = useState(true);

  useEffect(() => {
    if (isAuthenticated && view === "auth") {
      setView("dashboard");
    }
  }, [isAuthenticated, view]);

  useEffect(() => {
    if (!isAuthenticated || !user) {
      setDataLoading(false);
      return;
    }

    const loadData = async () => {
      setDataLoading(true);
      try {
        if (!useSupabase) {
          setReviews(getReviews());
        } else {
          const supaReviews = await getSupabaseReviews();
          setReviews(supaReviews);
        }
      } finally {
        setDataLoading(false);
      }
    };

    loadData();
  }, [isAuthenticated, user]);

  const addToast = useCallback((type: 'success' | 'error', title: string, message: string) => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, type, title, message, exiting: false }]);
    setTimeout(() => {
      setToasts(prev => prev.map(t => t.id === id ? { ...t, exiting: true } : t));
      setTimeout(() => {
        setToasts(prev => prev.filter(t => t.id !== id));
      }, 300);
    }, 3500);
  }, []);

  const transitionTo = useCallback((targetView: View, delay = 300) => {
    setLoading('entering');
    setTimeout(() => {
      setView(targetView);
      setLoading('exiting');
      setTimeout(() => setLoading(false), 350);
    }, delay);
  }, []);

  const handleLogin = async () => {
    await login();
    if (!useSupabase) {
      setGridLoading(true);
      transitionTo("dashboard", 1800);
      setTimeout(() => setGridLoading(false), 2200);
    }
  };

  const handleSelectRepo = (repo: Repo) => {
    transitionTo("review", 800);
    setSelectedRepo(repo);
  };

  const handleSubmitReview = async (points: number, feedback: string, checklist: { id: string; label: string; checked: boolean }[]) => {
    if (!selectedRepo || !user) return;

    const reviewId = crypto.randomUUID();
    const review: SavedReview = {
      id: reviewId,
      repoId: selectedRepo.id,
      repoName: selectedRepo.name,
      repoLang: selectedRepo.lang,
      feedback,
      checklist,
      karmaEarned: points,
      timestamp: new Date().toISOString(),
    };

    if (!useSupabase) {
      saveReview(review);
      addKarmaTransaction({
        id: crypto.randomUUID(),
        username: user.username,
        amount: points,
        reason: `Review: ${selectedRepo.name}`,
        reviewId,
        timestamp: new Date().toISOString(),
      });
    } else {
      await saveSupabaseReview(review);
      await addSupabaseKarmaTransaction({
        id: reviewId,
        username: user.username,
        amount: points,
        reason: `Review: ${selectedRepo.name}`,
        reviewId,
        timestamp: new Date().toISOString(),
      });
    }

    setReviews(prev => [review, ...prev]);
    transitionTo("dashboard", 2200);
    setTimeout(() => {
      addToast('success', 'Review committed', `+${points} karma added to your total`);
    }, 2400);
  };

  if (authLoading || dataLoading) {
    return (
      <div className="loading-overlay">
        <FlowerLoader />
        <div className="loading-text">Initializing tunnel...</div>
      </div>
    );
  }

  if (!user) {
    return <AuthView onLogin={handleLogin} />;
  }

  return (
    <div style={{ height: '100%' }}>
      {view === "auth" && <AuthView onLogin={handleLogin} />}

      {loading && (
        <div className={`loading-overlay loading-overlay--${loading}`}>
          <FlowerLoader />
          <div className="loading-text">Initializing tunnel...</div>
        </div>
      )}

      {view === "dashboard" && (
        <DashboardView
          user={user}
          onSelectRepo={handleSelectRepo}
          isLoading={gridLoading}
          reviews={reviews}
          prefs={prefs}
          onPrefsChange={updatePrefs}
        />
      )}

      {view === "review" && selectedRepo && (
        <SubmissionView
          repo={selectedRepo}
          onBack={() => setView("dashboard")}
          onSubmit={handleSubmitReview}
          prefs={prefs}
          onPrefsChange={updatePrefs}
        />
      )}

      <Hovercard position={hoverPos} user={user} />
      <ToastContainer toasts={toasts} onDismiss={() => {}} />

      <footer className="app-footer">
        CONNECTION: <span className="text-accent">SECURED</span> // v0.4.2 // PRXY_ENABLED
      </footer>
    </div>
  );
}

const App = () => (
  <AuthProvider>
    <AppContent />
  </AuthProvider>
);

export default App;
