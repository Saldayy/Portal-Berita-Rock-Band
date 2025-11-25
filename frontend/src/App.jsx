import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import News from './pages/News';
import NewsDetail from './pages/NewsDetail';
import Tours from './pages/Tours';
import TopSongs from './pages/TopSongs';
import Community from './pages/Community';
import CommunityNew from './pages/CommunityNew';
import CommunityPost from './pages/CommunityPost';
import About from './pages/About';
import Reviews from './pages/Reviews';
import ReviewDetail from './pages/ReviewDetail';
import Features from './pages/Features';
import FeatureDetail from './pages/FeatureDetail';
import Contact from './pages/Contact';
import Login from './pages/Login';
import Register from './pages/Register';
import ForgotPassword from './pages/ForgotPassword';
import SearchResults from './pages/SearchResults';
import FAQ from './pages/FAQ';
import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsOfService from './pages/TermsOfService';
import Admin from './pages/Admin';
import AdminLogin from './pages/AdminLogin';
import CreateNews from './pages/CreateNews';
import CreateReview from './pages/CreateReview';
import CreateFeature from './pages/CreateFeature';
import Profile from './pages/Profile';
import { CartProvider } from './context/CartContext';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { useEffect, useState } from 'react';
import './components/PageTransition.css';

function AppContent() {
  const location = useLocation();
  const [displayLocation, setDisplayLocation] = useState(location);
  const [transitionStage, setTransitionStage] = useState('entering');

  useEffect(() => {
    if (location !== displayLocation) {
      setTransitionStage('exiting');
    }
  }, [location, displayLocation]);

  useEffect(() => {
    if (transitionStage === 'exiting') {
      const timer = setTimeout(() => {
        setDisplayLocation(location);
        setTransitionStage('entering');
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [transitionStage, location]);

  // Scroll to top on route change
  useEffect(() => {
    if (transitionStage === 'entering') {
      // Disable scroll restoration for smooth transitions
      if ('scrollRestoration' in window.history) {
        window.history.scrollRestoration = 'manual';
      }
      const timer = setTimeout(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }, 150);
      return () => clearTimeout(timer);
    }
  }, [transitionStage]);

  const isAuthPage = location.pathname === '/login' || location.pathname === '/register' || location.pathname === '/forgot-password';
  const isAdminPage = location.pathname === '/admin' || location.pathname === '/admin/login' || location.pathname === '/admin/news/create' || location.pathname === '/admin/reviews/create' || location.pathname === '/admin/features/create';
  const isSearchPage = location.pathname === '/search';

  return (
    <div 
      className="min-h-screen" 
      style={{ 
        backgroundColor: 'var(--theme-bg-primary)',
        transition: 'background-color 0.5s cubic-bezier(0.4, 0, 0.2, 1), color 0.5s cubic-bezier(0.4, 0, 0.2, 1)'
      }}
    >
      {!isAuthPage && !isAdminPage && <Navbar />}
      <div className={`page-transition page-transition-${transitionStage}`}>
        <Routes location={displayLocation}>
          <Route path="/" element={<Home />} />
          <Route path="/news" element={<News />} />
          <Route path="/news/:id" element={<NewsDetail />} />
          <Route path="/tours" element={<Tours />} />
          <Route path="/top-songs" element={<TopSongs />} />
          <Route path="/community" element={<Community />} />
          <Route path="/community/new" element={<CommunityNew />} />
          <Route path="/community/:id" element={<CommunityPost />} />
          <Route path="/about" element={<About />} />
          <Route path="/features" element={<Features />} />
          <Route path="/features/:id" element={<FeatureDetail />} />
          <Route path="/reviews" element={<Reviews />} />
          <Route path="/reviews/:id" element={<ReviewDetail />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/search" element={<SearchResults />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/privacy" element={<PrivacyPolicy />} />
          <Route path="/terms" element={<TermsOfService />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/admin/news/create" element={<CreateNews />} />
          <Route path="/admin/reviews/create" element={<CreateReview />} />
          <Route path="/admin/features/create" element={<CreateFeature />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
      </div>
      {!isAuthPage && !isAdminPage && <Footer />}
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
    <AuthProvider>
      <CartProvider>
        <Router>
          <AppContent />
        </Router>
      </CartProvider>
    </AuthProvider>
    </ThemeProvider>
  );
}

export default App;

