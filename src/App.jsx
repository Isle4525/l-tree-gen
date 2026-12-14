import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppProvider';
import { Layout } from './components/layout/Layout';
import { HomePage } from './pages/HomePage';
import { PresetsPage } from './pages/PresetsPage';
import { SavedPage } from './pages/SavedPage';
import { CreatePage } from './pages/CreatePage';
import { NotFoundPage } from './pages/NotFoundPage';
import { ErrorBoundary } from './components/common/ErrorBoundary';

const EditorPage = lazy(() => import('./pages/EditorPage'));

export default function App() {
  return (
    <ErrorBoundary><AppProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="presets" element={<PresetsPage />} />
            <Route
              path="tree/:id"
              element={
                <Suspense
                  fallback={
                    <div role="status" className="py-12 text-center text-sm text-zinc-500">
                      Загрузка редактора спрайтов...
                    </div>
                  }
                >
                  <EditorPage />
                </Suspense>
              }
            />
            <Route path="saved" element={<SavedPage />} />
            <Route path="create" element={<CreatePage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AppProvider></ErrorBoundary>
  );
}
