import './styles.css';
import { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import { ProductDetailPage } from '@polydemo/products';
import { APP_TITLE_FALLBACK, getAppTitle } from './api/app-title';

export function App() {
  const [appTitle, setAppTitle] = useState(APP_TITLE_FALLBACK);

  useEffect(() => {
    let isMounted = true;

    getAppTitle()
      .then((title) => {
        if (isMounted) setAppTitle(title);
      })
      .catch(() => {
        if (isMounted) setAppTitle(APP_TITLE_FALLBACK);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    document.title = appTitle;
  }, [appTitle]);

  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-gray-50">
        <Navbar title={appTitle} />
        <main className="grow container mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/product/:id" element={<ProductDetailPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
