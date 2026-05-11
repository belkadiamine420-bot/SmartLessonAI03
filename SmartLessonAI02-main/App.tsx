
import React, { useState } from 'react';
import { HashRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Generator from './components/Generator';
import About from './components/About';
import Contact from './components/Contact';
import Privacy from './components/Privacy';

const App: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        {/* Navigation Header */}
        <header className="bg-blue-800 text-white shadow-lg no-print">
          <nav className="container mx-auto px-4 py-4 flex justify-between items-center">
            <Link to="/" className="text-2xl font-bold flex items-center gap-2">
              <span className="bg-white text-blue-800 p-1 rounded">DZ</span>
              <span>المنصة الذكية للمذكرات</span>
            </Link>
            
            <div className="hidden md:flex space-x-reverse space-x-6">
              <Link to="/" className="hover:text-blue-200 transition">الرئيسية</Link>
              <Link to="/about" className="hover:text-blue-200 transition">من نحن</Link>
              <Link to="/contact" className="hover:text-blue-200 transition">اتصل بنا</Link>
            </div>

            <button 
              className="md:hidden text-2xl"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              ☰
            </button>
          </nav>
          
          {isMenuOpen && (
            <div className="md:hidden bg-blue-700 px-4 py-2 flex flex-col space-y-2">
              <Link to="/" onClick={() => setIsMenuOpen(false)}>الرئيسية</Link>
              <Link to="/about" onClick={() => setIsMenuOpen(false)}>من نحن</Link>
              <Link to="/contact" onClick={() => setIsMenuOpen(false)}>اتصل بنا</Link>
              <Link to="/privacy" onClick={() => setIsMenuOpen(false)}>سياسة الخصوصية</Link>
            </div>
          )}
        </header>

        {/* Main Content Area */}
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Generator />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/privacy" element={<Privacy />} />
          </Routes>
        </main>

        {/* Footer */}
        <footer className="bg-gray-800 text-gray-300 py-8 no-print mt-12">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div>
                <h3 className="text-white text-lg font-semibold mb-4">المنصة الذكية</h3>
                <p className="text-sm">تطبيق تعليمي رائد يهدف إلى مساعدة الأساتذة في الجزائر على مواكبة التحول الرقمي في التعليم.</p>
              </div>
              <div>
                <h3 className="text-white text-lg font-semibold mb-4">روابط سريعة</h3>
                <ul className="text-sm space-y-2">
                  <li><Link to="/about" className="hover:text-white">عن المشروع</Link></li>
                  <li><Link to="/privacy" className="hover:text-white">سياسة الخصوصية</Link></li>
                  <li><a href="https://education.gov.dz" target="_blank" rel="noopener noreferrer" className="hover:text-white">وزارة التربية الوطنية</a></li>
                </ul>
              </div>
              <div>
                <h3 className="text-white text-lg font-semibold mb-4">تواصل معنا</h3>
                <p className="text-sm">البريد الإلكتروني: belkadiamine420@gmail.com</p>
        <div className="flex space-x-reverse space-x-4 mt-4">
                  <a href="https://www.facebook.com/amine.belkadi.146?locale=fr_FR" target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 flex items-center gap-1">
                    Facebook
                  </a>
                  <a href="https://www.instagram.com/belkadi_amine/" target="_blank" rel="noopener noreferrer" className="hover:text-pink-400 flex items-center gap-1">
                    Instagram
                  </a>
                </div>
              </div>
            </div>
            <div className="border-t border-gray-700 mt-8 pt-8 text-center text-xs">
              <p>© 2025 المنصة الذكية للمذكرات التربوية. جميع الحقوق محفوظة.</p>
            </div>
          </div>
        </footer>
      </div>
    </Router>
  );
};

export default App;
