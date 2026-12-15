import { useEffect, useRef, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { CurriculumNav } from '../navigation/CurriculumNav';
import { MobileNavDrawer } from '../navigation/MobileNavDrawer';
import { SiteFooter } from './SiteFooter';
import { StudyPath } from '../navigation/StudyPath';
import { SiteHeader } from './SiteHeader';

export function AppLayout() {
  const location = useLocation();
  const mainRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const searchButtonRef = useRef<HTMLButtonElement>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerInitialFocus, setDrawerInitialFocus] = useState<'menu' | 'search'>('menu');

  const activeTopicId = location.pathname.startsWith('/learn/')
    ? location.pathname.slice('/learn/'.length).split('/')[0]
    : undefined;
  const showDesktopCurriculum = Boolean(activeTopicId);

  useEffect(() => {
    setDrawerOpen(false);
    mainRef.current?.scrollTo({ top: 0, behavior: 'auto' });

    // A linked curriculum module manages focus when its lazy page mounts.
    if (location.pathname === '/curriculum' && location.hash.startsWith('#module-')) return;
    const focusFrame = window.requestAnimationFrame(() => {
      if (activeTopicId && location.hash && document.activeElement?.id === location.hash.slice(1)) return;
      mainRef.current?.focus({ preventScroll: true });
    });

    return () => window.cancelAnimationFrame(focusFrame);
  }, [location.pathname]);

  useEffect(() => {
    const path = location.pathname.replace(/\/+$/, '') || '/';
    const url = 'https://www.learnmlacademy.com' + path;
    // A direct visit already has the complete head. Avoid loading the SEO
    // module until an in-app navigation actually changes the canonical.
    if (document.querySelector('link[rel="canonical"]')?.getAttribute('href') === url) return;
    let cancelled = false;
    void import('../../utils/clientSeo').then(({ applyPageMetadata }) => {
      if (!cancelled) applyPageMetadata(path);
    });
    return () => { cancelled = true; };
  }, [location.pathname]);

  const openDrawer = (focusSearch = false) => {
    setDrawerInitialFocus(focusSearch ? 'search' : 'menu');
    setDrawerOpen(true);
  };

  useEffect(() => {
    const handleOpenNav = (e: Event) => {
      const customEvent = e as CustomEvent<{ focusSearch?: boolean }>;
      openDrawer(Boolean(customEvent.detail?.focusSearch));
    };
    window.addEventListener('learnml:open-nav', handleOpenNav);
    return () => window.removeEventListener('learnml:open-nav', handleOpenNav);
  }, []);

  return (
    <div className="flex h-screen supports-[height:100dvh]:h-dvh flex-col overflow-hidden bg-[var(--lma-canvas)] font-sans text-[var(--lma-text-primary)]">
      <a href="#main-scroll" className="lma-skip-link" data-nosnippet="">
        Skip to main content
      </a>

      <SiteHeader
        menuButtonRef={menuButtonRef}
        searchButtonRef={searchButtonRef}
        navigationOpen={drawerOpen}
        onOpenNavigation={openDrawer}
      />

      <div className="flex min-h-0 flex-1">
        {showDesktopCurriculum && (
          <aside
            aria-label="Curriculum navigation"
            data-nosnippet=""
            className="lma-scrollbar hidden w-[var(--lma-curriculum-width)] shrink-0 overflow-y-auto border-r border-slate-200/90 bg-white px-2.5 py-4 lg:block"
          >
            <CurriculumNav activeTopicId={activeTopicId} />
          </aside>
        )}

        <main
          id="main-scroll"
          ref={mainRef}
          tabIndex={-1}
          className="lma-scrollbar relative flex min-w-0 flex-1 flex-col overflow-x-hidden overflow-y-auto bg-[var(--lma-canvas)]"
        >
          <div className="min-w-0 flex-1 [overflow-wrap:anywhere]">
            <Outlet context={{ openDrawer, activeTopicId }} />
          </div>
          {!activeTopicId && <StudyPath route={location.pathname} />}
          <SiteFooter />
        </main>
      </div>

      <MobileNavDrawer
        open={drawerOpen}
        activeTopicId={activeTopicId}
        initialFocus={drawerInitialFocus}
        returnFocusRef={drawerInitialFocus === 'search' ? searchButtonRef : menuButtonRef}
        onClose={() => setDrawerOpen(false)}
      />

    </div>
  );
}
