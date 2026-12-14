import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppProvider';
import { Layout } from './components/layout/Layout';
import { HomePage } from './pages/HomePage';
import { PresetsPage } from './pages/PresetsPage';
import { EditorPage } from './pages/EditorPage';
import { SavedPage } from './pages/SavedPage';
import { CreatePage } from './pages/CreatePage';
import { NotFoundPage } from './pages/NotFoundPage';

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="presets" element={<PresetsPage />} />
            <Route path="tree/:id" element={<EditorPage />} />
            <Route path="saved" element={<SavedPage />} />
            <Route path="create" element={<CreatePage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}