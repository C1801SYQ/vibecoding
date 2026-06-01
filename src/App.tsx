import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useState } from 'react';
import { Header } from './components/Header';
import { HomePage } from './pages/HomePage';
import { AppDetailPage } from './pages/AppDetailPage';
import { AppPlayPage } from './pages/AppPlayPage';

function App() {
  const [search, setSearch] = useState('');

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-bg">
        <Header onSearch={setSearch} />
        <Routes>
          <Route path="/" element={<HomePage search={search} />} />
          <Route path="/apps/:slug" element={<AppDetailPage />} />
          <Route path="/apps/:slug/play" element={<AppPlayPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
