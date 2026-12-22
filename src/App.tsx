/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { NAV_ITEMS, PageId } from './data/travelData';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { BerandaPage } from './pages/BerandaPage';
import { TentangKamiPage } from './pages/TentangKamiPage';
import { BiayaPaketPage } from './pages/BiayaPaketPage';
import { KontakPage } from './pages/KontakPage';
import { SyaratKetentuanPage } from './pages/SyaratKetentuanPage';

const VALID_PAGES = new Set<PageId>(NAV_ITEMS.map((item) => item.id));

function readPageFromHash(): PageId {
  if (typeof window === 'undefined') return 'beranda';
  const raw = window.location.hash.replace(/^#/, '') as PageId;
  return VALID_PAGES.has(raw) ? raw : 'beranda';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>(readPageFromHash);
  const [initialFlyerId, setInitialFlyerId] = useState<string | undefined>(undefined);

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentPage(readPageFromHash());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleNavigate = useCallback((page: PageId, flyerId?: string) => {
    setInitialFlyerId(flyerId);
    setCurrentPage(page);
    if (typeof window !== 'undefined') {
      const nextHash = `#${page}`;
      if (window.location.hash !== nextHash) {
        window.history.pushState(null, '', nextHash);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const handleClearInitialFlyer = useCallback(() => {
    setInitialFlyerId(undefined);
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#1e2226]">
      <Navbar currentPage={currentPage} onNavigate={handleNavigate} />

      <main className="flex-1">
        {currentPage === 'beranda' && <BerandaPage onNavigate={handleNavigate} />}
        {currentPage === 'tentang-kami' && (
          <TentangKamiPage onNavigate={handleNavigate} />
        )}
        {currentPage === 'biaya-paket' && (
          <BiayaPaketPage
            onNavigate={handleNavigate}
            initialFlyerId={initialFlyerId}
            onClearInitialFlyer={handleClearInitialFlyer}
          />
        )}
        {currentPage === 'kontak' && <KontakPage />}
        {currentPage === 'syarat-ketentuan' && (
          <SyaratKetentuanPage onNavigate={handleNavigate} />
        )}
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
