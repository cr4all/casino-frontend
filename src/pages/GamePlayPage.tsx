import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useAuthStore } from '@/stores/authStore';
import { useLanguageInit } from '@/hooks/useLanguageInit';
import { useScrollToTopOnNavigate } from '@/hooks/useScrollToTopOnNavigate';
import { useTranslation } from '@/hooks/useTranslation';
import { Modal } from '@/components/common/Modal';
import { GameService } from '@/services/GameService';
import { getApiErrorMessage } from '@/utils/apiError';
import { isNativeApp } from '@/utils/capacitor';
import { fitGameWindow } from '@/utils/gameWindow';
import { GAME_FOCUS_CHANNEL } from '@/utils/openGameWindow';
import type { Game } from '@/types';

export function GamePlayPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const hasHydrated = useAuthStore((s) => s.hasHydrated);
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const [game, setGame] = useState<Game | null>(null);
  const [launchUrl, setLaunchUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const nativeApp = isNativeApp();

  useLanguageInit();
  useScrollToTopOnNavigate();

  useEffect(() => {
    document.documentElement.classList.add('horizontal-page-lock');
    document.body.classList.add('horizontal-page-lock');

    return () => {
      document.documentElement.classList.remove('horizontal-page-lock');
      document.body.classList.remove('horizontal-page-lock');
    };
  }, []);

  useEffect(() => {
    if (nativeApp) return;

    const channel = new BroadcastChannel(GAME_FOCUS_CHANNEL);
    channel.onmessage = (event: MessageEvent<{ type?: string }>) => {
      if (event.data?.type === 'focus') {
        window.focus();
      }
    };
    return () => channel.close();
  }, [nativeApp]);

  useEffect(() => {
    if (nativeApp) return;
    fitGameWindow();
  }, [nativeApp]);

  useEffect(() => {
    if (nativeApp || !launchUrl) return;
    fitGameWindow();
  }, [launchUrl, nativeApp]);

  useEffect(() => {
    if (nativeApp) return;
    window.focus();
  }, [id, nativeApp]);

  const handleClose = () => {
    if (nativeApp) {
      navigate(-1);
      return;
    }

    try {
      const channel = new BroadcastChannel(GAME_FOCUS_CHANNEL);
      channel.postMessage({ type: 'close' });
      channel.close();
    } catch {
      // Parent close signal is optional; window.close() covers script-opened popups.
    }

    window.close();
  };

  useEffect(() => {
    if (!hasHydrated) return;

    if (!isAuthenticated) {
      setLoading(false);
      setError(t('gamePlay.loginRequired'));
      return;
    }
    if (!id) return;

    const gameId = Number(id);

    Promise.all([GameService.getGame(gameId), GameService.launch(gameId)])
      .then(([gameData, launchResult]) => {
        setGame(gameData);
        setLaunchUrl(launchResult.launch_url);
        document.title = gameData.name;
      })
      .catch((err) => {
        setError(getApiErrorMessage(err, t('gamePlay.launchError')));
      })
      .finally(() => setLoading(false));
  }, [id, hasHydrated, isAuthenticated, t]);

  const playShellClass =
    'game-play-shell relative flex h-dvh w-dvw max-w-full min-w-0 flex-col overflow-hidden overscroll-x-none bg-black';

  if (loading) {
    return (
      <div className={`${playShellClass} items-center justify-center gap-3`}>
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-accent-gold border-t-transparent" />
        <p className="text-sm text-muted">{t('gamePlay.launching')}</p>
      </div>
    );
  }

  if (error || !launchUrl) {
    return (
      <div className={playShellClass}>
        <Modal isOpen onClose={handleClose} title={t('gamePlay.launchFailed')}>
          <p className="whitespace-pre-wrap text-sm text-red-400">{error ?? t('gamePlay.launchFailed')}</p>
          <p className="mt-2 text-sm text-muted">{t('gamePlay.tryAgain')}</p>
          <button
            type="button"
            onClick={handleClose}
            className="mt-6 w-full rounded-lg bg-accent-gold py-2.5 text-sm font-bold text-background transition-colors hover:bg-accent-gold/90"
          >
            {t('gamePlay.closeWindow')}
          </button>
        </Modal>
      </div>
    );
  }

  return (
    <div className={playShellClass}>
      <iframe
        src={launchUrl}
        title={game?.name ?? t('gamePlay.defaultName')}
        className="h-full w-full max-w-full min-w-0 flex-1 border-0 bg-black"
        style={{ touchAction: 'pan-y' }}
        allow="fullscreen; autoplay"
      />
    </div>
  );
}
