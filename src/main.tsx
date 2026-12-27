import { Component, type ErrorInfo, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
  if (import.meta.env.PROD) {
    window.addEventListener('load', () => {
      navigator.serviceWorker
        .register('/sw.js', { scope: '/' })
        .then(async (registration) => {
          try {
            const syncMgr = (registration as unknown as { sync?: { register: (tag: string) => Promise<void> } }).sync;
            if (syncMgr) {
              await syncMgr.register('tauthadis-sync-queue');
            }
            const periodicMgr = (registration as unknown as {
              periodicSync?: { register: (tag: string, opts: { minInterval: number }) => Promise<void> };
            }).periodicSync;
            if (periodicMgr) {
              await periodicMgr.register('tauthadis-daily-kitab-sync', {
                minInterval: 24 * 60 * 60 * 1000,
              });
            }
          } catch {
            // Permission or browser API not available — safe to ignore
          }
        })
        .catch(() => {});
    });
  } else {
    navigator.serviceWorker
      .getRegistrations()
      .then((registrations) => {
        for (const reg of registrations) {
          reg.unregister().catch(() => {});
        }
      })
      .catch(() => {});
  }
}

interface RootErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

class RootErrorBoundary extends Component<{ children: ReactNode }, RootErrorBoundaryState> {
  state: RootErrorBoundaryState = { hasError: false, errorMessage: '' };

  static getDerivedStateFromError(error: Error): RootErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error?.message || 'Ralat paparan tidak dijangka.',
    };
  }

  componentDidCatch(_error: Error, _info: ErrorInfo): void {
    // Error boundary prevents silent white screen
  }

  handleRecover = async () => {
    try {
      if ('serviceWorker' in navigator) {
        const regs = await navigator.serviceWorker.getRegistrations();
        await Promise.all(regs.map((r) => r.unregister()));
      }
      if ('caches' in window) {
        const keys = await window.caches.keys();
        await Promise.all(keys.map((k) => window.caches.delete(k)));
      }
    } catch {
      // abaikan
    }
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-[#f4f9f5] p-6 text-[#1a3326]">
          <div className="max-w-md w-full rounded-2xl border border-emerald-200 bg-white p-6 shadow-sm space-y-4">
            <h1 className="text-lg font-bold">Paparan aplikasi sedang dipulihkan</h1>
            <p className="text-sm text-emerald-900/80">
              Berlaku gangguan sementara semasa memuatkan halaman. Klik butang di bawah untuk
              menyegarkan semula aplikasi dengan selamat.
            </p>
            <button
              type="button"
              onClick={this.handleRecover}
              className="w-full rounded-xl bg-emerald-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-800 transition-colors cursor-pointer"
            >
              Muat Semula Aplikasi
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

createRoot(document.getElementById('root')!).render(
  <RootErrorBoundary>
    <App />
  </RootErrorBoundary>
);
