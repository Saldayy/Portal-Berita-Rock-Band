import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { FaSearch, FaBars, FaTimes, FaUserPlus, FaSignInAlt, FaUser, FaSignOutAlt, FaMoon, FaSun, FaEdit } from 'react-icons/fa';

const Navbar = () => {
  const { user, logout } = useAuth();
  const { themeMode, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
    setIsMenuOpen(false);
  };

  const isActive = (path) => {
    return location.pathname === path;
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const handleSearch = (e) => {
    if (e.key === 'Enter' || e.type === 'click') {
      e.preventDefault();
      if (searchQuery.trim()) {
        navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
        setSearchQuery('');
      }
    }
  };


  return (
    <nav 
      className="sticky top-0 z-50 w-full" 
      style={{ fontFamily: 'Inter, sans-serif', fontSize: '14px', color: 'var(--theme-text-primary)' }}
    >
      {/* Header Section - Top Bar */}
      <div 
        className="w-full relative shadow-lg" 
        style={{ 
          height: '85px',
          background: `linear-gradient(to bottom, var(--theme-bg-primary), var(--theme-bg-secondary), var(--theme-bg-primary))`
        }}
      >
        {/* Subtle gradient overlay */}
        <div 
          className="absolute inset-0 pointer-events-none"
          style={{
            background: `linear-gradient(to right, transparent, var(--theme-overlay), transparent)`
          }}
        ></div>
        
        {/* Bottom Border - Monochrome Line */}
        <div 
          className="absolute bottom-0 left-0 right-0 h-[1px]"
          style={{
            background: `linear-gradient(to right, transparent, var(--theme-border), transparent)`
          }}
        ></div>
        
        <div className="max-w-[1440px] mx-auto h-full relative px-4 lg:px-6">
          {/* Search Bar - Left */}
          <div className="hidden lg:block absolute" style={{ top: '50%', left: '24px', transform: 'translateY(-50%)' }}>
            <div className="relative group" style={{ width: '480px', height: '48px' }}>
              {/* Background with opacity */}
              <div 
                className="absolute inset-0 transition-all duration-300 backdrop-blur-sm" 
                style={{ 
                  borderRadius: '0',
                  border: `1px solid var(--theme-border-light)`,
                  backgroundColor: themeMode === 'dark' ? 'rgba(0, 0, 0, 0.6)' : 'rgba(255, 255, 255, 0.6)'
                }}
              ></div>
              {/* Glow effect on focus */}
              <div 
                className="absolute inset-0 transition-all duration-300 opacity-0 group-focus-within:opacity-100"
                style={{ 
                  borderRadius: '0',
                  boxShadow: `0 0 25px var(--theme-shadow), inset 0 0 25px var(--theme-overlay)`,
                  border: `1px solid var(--theme-border-dark)`
                }}
              ></div>
              {/* Input field */}
              <input
                type="text"
                placeholder="Search news, reviews, features..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyPress={handleSearch}
                className="absolute inset-0 bg-transparent px-6 pr-14 text-base font-normal focus:outline-none transition-all duration-300 z-10"
                style={{ 
                  borderRadius: '0',
                  color: 'var(--theme-text-primary)'
                }}
                onFocus={(e) => {
                  e.target.style.opacity = '1';
                }}
                onBlur={(e) => {
                  e.target.style.opacity = '0.9';
                }}
              />
              <style>{`
                input::placeholder {
                  color: var(--theme-text-tertiary);
                  opacity: 0.6;
                }
              `}</style>
              {/* Search Icon - Clickable */}
              <button
                onClick={handleSearch}
                className="absolute right-5 top-1/2 transform -translate-y-1/2 z-10 cursor-pointer hover:opacity-100 transition-all duration-300"
                style={{ opacity: 0.7, color: 'var(--theme-text-primary)' }}
                type="button"
              >
                <FaSearch className="w-5 h-5 transition-all duration-300 group-focus-within:opacity-100 group-focus-within:scale-110" style={{ color: 'var(--theme-text-primary)' }} />
              </button>
            </div>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="lg:hidden absolute left-4 top-1/2 transform -translate-y-1/2">
            <button 
              onClick={toggleMenu}
              className="hover:opacity-80 transition-opacity p-2 z-50 relative"
              style={{ color: 'var(--theme-text-primary)' }}
            >
              {isMenuOpen ? (
                <FaTimes className="w-6 h-6" />
              ) : (
                <FaBars className="w-6 h-6" />
              )}
            </button>
          </div>

          {/* Logo - Center */}
          <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10">
            <Link 
              to="/" 
              className="inline-block"
            >
              <span 
                className="font-metal text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold tracking-wider"
                style={{
                  color: 'var(--theme-text-primary)',
                  letterSpacing: '0.15em'
                }}
              >
                VORTEXA
              </span>
            </Link>
          </div>

          {/* Auth Buttons - Right */}
          <div className="absolute right-4 lg:right-12 top-1/2 transform -translate-y-1/2 flex items-center space-x-3 sm:space-x-4 z-10">
            {/* Theme Toggle - Left of Auth Buttons */}
            <button
              onClick={toggleTheme}
              className="p-2 hover:opacity-80 transition-all duration-200 flex items-center justify-center"
              style={{ 
                borderRadius: '0',
                color: 'var(--theme-text-primary)',
                backgroundColor: 'transparent',
                border: 'none',
                outline: 'none',
                boxShadow: 'none'
              }}
              onFocus={(e) => {
                e.target.style.boxShadow = 'none';
                e.target.style.outline = 'none';
              }}
              onBlur={(e) => {
                e.target.style.boxShadow = 'none';
                e.target.style.outline = 'none';
              }}
            >
              {themeMode === 'dark' ? (
                <FaSun className="text-xl" />
              ) : (
                <FaMoon className="text-xl" />
              )}
            </button>
            {user ? (
              <div className="relative">
                <button
                  onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                  className="p-3 transition-all duration-200 hover:opacity-80 flex items-center justify-center"
                  style={{ 
                    backgroundColor: 'transparent',
                    color: 'var(--theme-text-primary)',
                    border: 'none'
                  }}
                >
                  <FaUser className="text-xl" />
                </button>
                
                {isUserMenuOpen && (
                  <>
                    <div 
                      className="fixed inset-0 z-40"
                      onClick={() => setIsUserMenuOpen(false)}
                    ></div>
                    <div 
                      className="absolute right-0 top-full mt-2 w-56 z-50 border shadow-lg"
                      style={{
                        backgroundColor: 'var(--theme-bg-secondary)',
                        borderColor: 'var(--theme-border-light)',
                        borderRadius: '0'
                      }}
                    >
                      <div className="p-4 border-b" style={{ borderColor: 'var(--theme-border-light)' }}>
                        <div className="font-semibold text-sm" style={{ color: 'var(--theme-text-primary)' }}>
                          {user.username}
                        </div>
                        {user.role === 'admin' && (
                          <div className="text-xs mt-1" style={{ color: 'var(--theme-text-secondary)' }}>
                            Administrator
                          </div>
                        )}
                      </div>
                      
                      <button
                        onClick={() => {
                          navigate('/profile');
                          setIsUserMenuOpen(false);
                        }}
                        className="w-full px-4 py-3 text-left text-sm transition-all duration-200 hover:opacity-80 flex items-center space-x-2 border-b"
                        style={{ 
                          color: 'var(--theme-text-primary)',
                          borderColor: 'var(--theme-border-light)'
                        }}
                      >
                        <FaEdit className="text-sm" />
                        <span>Edit Profile</span>
                      </button>
                      
                      <button
                        onClick={() => {
                          handleLogout();
                          setIsUserMenuOpen(false);
                        }}
                        className="w-full px-4 py-3 text-left text-sm transition-all duration-200 hover:opacity-80 flex items-center space-x-2"
                        style={{ color: 'var(--theme-text-primary)' }}
                      >
                        <FaSignOutAlt className="text-sm" />
                        <span>Log Out</span>
                      </button>
                    </div>
                  </>
                )}
              </div>
            ) : (
              <>
                <Link
                  to="/register"
                  className="px-6 py-3 backdrop-blur-sm text-base font-bold transition-all duration-200 whitespace-nowrap flex items-center space-x-2 border"
                  style={{ 
                    borderRadius: '0',
                    backgroundColor: themeMode === 'dark' ? 'rgba(0, 0, 0, 0.8)' : 'rgba(255, 255, 255, 0.8)',
                    color: 'var(--theme-text-primary)',
                    borderColor: 'var(--theme-border)'
                  }}
                >
                  <FaUserPlus className="text-base" />
                  <span>Sign Up</span>
                </Link>
                <Link
                  to="/login"
                  className="px-6 py-3 text-base font-bold transition-all duration-200 whitespace-nowrap flex items-center space-x-2 shadow-md border"
                  style={{ 
                    borderRadius: '0',
                    backgroundColor: themeMode === 'dark' ? 'var(--theme-text-primary)' : 'var(--theme-text-primary)',
                    color: themeMode === 'dark' ? 'var(--theme-bg-primary)' : 'var(--theme-bg-primary)',
                    borderColor: 'var(--theme-border)'
                  }}
                >
                  <FaSignInAlt className="text-base" />
                  <span>Log In</span>
                </Link>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Navigation Bar - Bottom Bar */}
      <div 
        className="w-full relative overflow-hidden shadow-md" 
        style={{ 
          height: '70px',
          background: `linear-gradient(to bottom, var(--theme-bg-primary), var(--theme-bg-secondary), var(--theme-bg-primary))`
        }}
      >
        {/* Top Border - Monochrome Line */}
        <div 
          className="absolute top-0 left-0 right-0 h-[1px]"
          style={{
            background: `linear-gradient(to right, transparent, var(--theme-border), transparent)`
          }}
        ></div>
        {/* Bottom Border - Monochrome Line */}
        <div 
          className="absolute bottom-0 left-0 right-0 h-[1px]"
          style={{
            background: `linear-gradient(to right, transparent, var(--theme-border-light), transparent)`
          }}
        ></div>
        {/* Subtle Glow Effect */}
        <div 
          className="absolute inset-0 pointer-events-none"
          style={{
            background: `linear-gradient(to right, transparent, var(--theme-overlay), transparent)`
          }}
        ></div>

        <div className="max-w-[1440px] mx-auto h-full relative px-4 lg:px-0">
          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center justify-center h-full relative w-full">
            <div className="flex items-center justify-center space-x-8 xl:space-x-12 w-full">
              {/* Home */}
              <Link 
                to="/" 
                className={`text-lg font-bold hover:opacity-100 transition-all duration-200 ${
                  isActive('/') ? 'opacity-100' : 'opacity-50'
                }`}
                style={{ 
                  background: 'none',
                  border: 'none',
                  outline: 'none',
                  boxShadow: 'none',
                  color: 'var(--theme-text-primary)'
                }}
              >
                Home
              </Link>

              {/* News - Active/Highlighted */}
              <Link 
                to="/news" 
                className={`text-lg font-bold hover:opacity-100 transition-all duration-200 ${
                  isActive('/news') ? 'opacity-100' : 'opacity-50'
                }`}
                style={{ 
                  background: 'none',
                  border: 'none',
                  outline: 'none',
                  boxShadow: 'none',
                  color: 'var(--theme-text-primary)'
                }}
              >
                News
              </Link>

              {/* Reviews */}
              <Link 
                to="/reviews" 
                className={`text-lg font-bold hover:opacity-100 transition-all duration-200 ${
                  isActive('/reviews') ? 'opacity-100' : 'opacity-50'
                }`}
                style={{ 
                  background: 'none',
                  border: 'none',
                  outline: 'none',
                  boxShadow: 'none',
                  color: 'var(--theme-text-primary)'
                }}
              >
                Reviews
              </Link>

              {/* Features */}
              <Link 
                to="/features" 
                className={`text-lg font-bold hover:opacity-100 transition-all duration-200 ${
                  isActive('/features') ? 'opacity-100' : 'opacity-50'
                }`}
                style={{ 
                  background: 'none',
                  border: 'none',
                  outline: 'none',
                  boxShadow: 'none',
                  color: 'var(--theme-text-primary)'
                }}
              >
                Features
              </Link>

              {/* Tours */}
              <Link 
                to="/tours" 
                className={`text-lg font-bold hover:opacity-100 transition-all duration-200 ${
                  isActive('/tours') ? 'opacity-100' : 'opacity-50'
                }`}
                style={{ 
                  background: 'none',
                  border: 'none',
                  outline: 'none',
                  boxShadow: 'none',
                  color: 'var(--theme-text-primary)'
                }}
              >
                Tours
              </Link>

              {/* Top 100 Rock */}
              <Link 
                to="/top-songs" 
                className={`text-lg font-bold hover:opacity-100 transition-all duration-200 ${
                  isActive('/top-songs') ? 'opacity-100' : 'opacity-50'
                }`}
                style={{ 
                  background: 'none',
                  border: 'none',
                  outline: 'none',
                  boxShadow: 'none',
                  color: 'var(--theme-text-primary)'
                }}
              >
                Top 100 Rock
              </Link>

              {/* Community */}
              <Link 
                to="/community" 
                className={`text-lg font-bold hover:opacity-100 transition-all duration-200 ${
                  isActive('/community') ? 'opacity-100' : 'opacity-50'
                }`}
                style={{ 
                  background: 'none',
                  border: 'none',
                  outline: 'none',
                  boxShadow: 'none',
                  color: 'var(--theme-text-primary)'
                }}
              >
                Community
              </Link>

              {/* Contact */}
              <Link 
                to="/contact" 
                className={`text-lg font-bold hover:opacity-100 transition-all duration-200 ${
                  isActive('/contact') ? 'opacity-100' : 'opacity-50'
                }`}
                style={{ 
                  background: 'none',
                  border: 'none',
                  outline: 'none',
                  boxShadow: 'none',
                  color: 'var(--theme-text-primary)'
                }}
              >
                Contact
              </Link>
            </div>
          </div>

          {/* Mobile/Tablet Navigation - Hidden by default, shown on click */}
          <div 
            className={`lg:hidden fixed top-[154px] left-0 right-0 border-t transition-all duration-300 ease-in-out z-40 ${
              isMenuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-full pointer-events-none'
            }`}
            style={{ 
              maxHeight: 'calc(100vh - 154px)', 
              overflowY: 'auto',
              backgroundColor: 'var(--theme-bg-primary)',
              borderColor: 'var(--theme-border)'
            }}
          >
            <div className="flex flex-col py-4 px-4 space-y-4">
              <Link 
                to="/" 
                onClick={closeMenu}
                className={`text-base font-bold py-3 px-4 rounded-lg transition-colors ${
                  isActive('/') ? '' : ''
                }`}
                style={{
                  color: 'var(--theme-text-primary)',
                  backgroundColor: isActive('/') ? 'var(--theme-overlay)' : 'transparent'
                }}
              >
                Home
              </Link>
              <Link 
                to="/news" 
                onClick={closeMenu}
                className={`text-base font-normal py-3 px-4 rounded-lg transition-colors ${
                  isActive('/news') ? 'font-bold' : 'opacity-50'
                }`}
                style={{
                  color: 'var(--theme-text-primary)',
                  backgroundColor: isActive('/news') ? 'var(--theme-overlay)' : 'transparent'
                }}
              >
                News
              </Link>
              <Link 
                to="/reviews" 
                onClick={closeMenu}
                className={`text-base font-normal py-3 px-4 rounded-lg transition-colors ${
                  isActive('/reviews') ? 'font-bold' : 'opacity-50'
                }`}
                style={{
                  color: 'var(--theme-text-primary)',
                  backgroundColor: isActive('/reviews') ? 'var(--theme-overlay)' : 'transparent'
                }}
              >
                Reviews
              </Link>
              <Link 
                to="/features" 
                onClick={closeMenu}
                className={`text-base font-normal py-3 px-4 rounded-lg transition-colors ${
                  isActive('/features') ? 'font-bold' : 'opacity-50'
                }`}
                style={{
                  color: 'var(--theme-text-primary)',
                  backgroundColor: isActive('/features') ? 'var(--theme-overlay)' : 'transparent'
                }}
              >
                Features
              </Link>
              <Link 
                to="/tours" 
                onClick={closeMenu}
                className={`text-base font-normal py-3 px-4 rounded-lg transition-colors ${
                  isActive('/tours') ? 'font-bold' : 'opacity-50'
                }`}
                style={{
                  color: 'var(--theme-text-primary)',
                  backgroundColor: isActive('/tours') ? 'var(--theme-overlay)' : 'transparent'
                }}
              >
                Tours
              </Link>
              <Link 
                to="/top-songs" 
                onClick={closeMenu}
                className={`text-base font-normal py-3 px-4 rounded-lg transition-colors ${
                  isActive('/top-songs') ? 'font-bold' : 'opacity-50'
                }`}
                style={{
                  color: 'var(--theme-text-primary)',
                  backgroundColor: isActive('/top-songs') ? 'var(--theme-overlay)' : 'transparent'
                }}
              >
                Top 100 Rock
              </Link>
              <Link 
                to="/community" 
                onClick={closeMenu}
                className={`text-base font-normal py-3 px-4 rounded-lg transition-colors ${
                  isActive('/community') ? 'font-bold' : 'opacity-50'
                }`}
                style={{
                  color: 'var(--theme-text-primary)',
                  backgroundColor: isActive('/community') ? 'var(--theme-overlay)' : 'transparent'
                }}
              >
                Community
              </Link>
              <Link 
                to="/contact" 
                onClick={closeMenu}
                className={`text-base font-normal py-3 px-4 rounded-lg transition-colors ${
                  isActive('/contact') ? 'font-bold' : 'opacity-50'
                }`}
                style={{
                  color: 'var(--theme-text-primary)',
                  backgroundColor: isActive('/contact') ? 'var(--theme-overlay)' : 'transparent'
                }}
              >
                Contact
              </Link>
            </div>
          </div>

          {/* Overlay when menu is open */}
          {isMenuOpen && (
            <div 
              className="lg:hidden fixed inset-0 z-30"
              onClick={closeMenu}
              style={{ 
                top: '154px',
                backgroundColor: themeMode === 'dark' ? 'rgba(0, 0, 0, 0.5)' : 'rgba(255, 255, 255, 0.5)'
              }}
            ></div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

