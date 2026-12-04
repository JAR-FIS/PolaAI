import { useCallback, useEffect, useState } from 'react';
import App from './App';
import { V2Phase1Shell } from './v2/V2Phase1Shell';
import { parseV2PreviewMode } from './v2/navigationMap';

function readCurrentPreviewMode() {
  if (typeof window === 'undefined') {
    return { active: false, section: 'beranda' as const };
  }
  return parseV2PreviewMode(window.location.hash, window.location.search);
}

/**
 * Thin top-level switcher that isolates PolaAI v2.0 Phase 1 prototype (#/v2-preview)
 * from the v1.5.8 functional baseline so zero production routes or behaviors change.
 */
export function AppRoot() {
  const [previewMode, setPreviewMode] = useState(readCurrentPreviewMode);

  useEffect(() => {
    const sync = () => {
      setPreviewMode(readCurrentPreviewMode());
    };
    window.addEventListener('hashchange', sync);
    window.addEventListener('popstate', sync);
    return () => {
      window.removeEventListener('hashchange', sync);
      window.removeEventListener('popstate', sync);
    };
  }, []);

  const handleExitToBaseline = useCallback((targetHash: string) => {
    const cleanTarget = targetHash.startsWith('#') ? targetHash : `#${targetHash}`;
    // Clear ?preview=v2 if it was used on entry
    if (window.location.search.includes('preview=v2')) {
      const nextUrl = `${window.location.pathname}${cleanTarget}`;
      window.history.pushState(null, '', nextUrl);
    } else {
      window.location.hash = cleanTarget;
    }
    setPreviewMode(parseV2PreviewMode(cleanTarget, ''));
  }, []);

  if (previewMode.active) {
    return (
      <V2Phase1Shell
        initialSection={previewMode.section}
        onExitToBaseline={handleExitToBaseline}
      />
    );
  }

  return <App />;
}
