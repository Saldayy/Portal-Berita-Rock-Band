import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { useCart } from '../context/CartContext';
import { FaEye, FaShoppingCart, FaGuitar } from 'react-icons/fa';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);
  const [isPageLoaded, setIsPageLoaded] = useState(false);
  const [hoveredProduct, setHoveredProduct] = useState(null);
  const [activeCategory, setActiveCategory] = useState('NEW');
  const { addToCart } = useCart();

  // Scroll to top and fade in on page load/refresh
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(() => {
      setIsPageLoaded(true);
    }, 100);
  }, []);

  // Mock products data for frontend display
  const mockProducts = [
    // Guitars
    { id: 1, name: 'Vortexa Electric Guitar Pro', description: 'Premium electric guitar with humbucker pickups', price: 2500, category: 'guitar', image_url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80', stock: 10, brand: 'Vortexa' },
    { id: 2, name: 'Vortexa Electric Guitar Standard', description: 'High-quality standard electric guitar', price: 1800, category: 'guitar', image_url: 'https://images.unsplash.com/photo-1516924962500-2b4b3b99ea02?w=800&q=80', stock: 15, brand: 'Vortexa' },
    { id: 3, name: 'Vortexa Classic Les Paul', description: 'Classic Les Paul style electric guitar', price: 3200, category: 'guitar', image_url: 'https://images.unsplash.com/photo-1564186763535-ebb21ef5277f?w=800&q=80', stock: 8, brand: 'Vortexa' },
    { id: 4, name: 'Vortexa Stratocaster', description: 'Stratocaster style electric guitar', price: 2800, category: 'guitar', image_url: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800&q=80', stock: 12, brand: 'Vortexa' },
    // T-Shirts
    { id: 5, name: 'Vortexa Classic Rock T-Shirt', description: 'Premium t-shirt with Vortexa logo design', price: 35, category: 'merchandise', image_url: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80', stock: 50, brand: 'Vortexa' },
    { id: 6, name: 'Vortexa Band Logo T-Shirt', description: 'Classic band logo t-shirt with vintage design', price: 35, category: 'merchandise', image_url: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=800&q=80', stock: 45, brand: 'Vortexa' },
    { id: 7, name: 'Vortexa Rock Legends T-Shirt', description: 'T-shirt featuring iconic rock legends', price: 38, category: 'merchandise', image_url: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80', stock: 40, brand: 'Vortexa' },
    { id: 8, name: 'Vortexa Tour T-Shirt', description: 'Limited edition tour t-shirt', price: 40, category: 'merchandise', image_url: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80', stock: 30, brand: 'Vortexa' },
    // Caps
    { id: 9, name: 'Vortexa Classic Dad Hat', description: 'Classic dad hat with embroidered logo', price: 30, category: 'merchandise', image_url: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=800&q=80', stock: 60, brand: 'Vortexa' },
    { id: 10, name: 'Vortexa Snapback Cap', description: 'Adjustable snapback cap with bold branding', price: 32, category: 'merchandise', image_url: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=80', stock: 55, brand: 'Vortexa' },
    { id: 11, name: 'Vortexa Rock Cap', description: 'Premium rock cap with vintage design', price: 35, category: 'merchandise', image_url: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=800&q=80', stock: 50, brand: 'Vortexa' },
    // Hoodies
    { id: 12, name: 'Vortexa Rock Band Hoodie', description: 'Exclusive design hoodie for concerts', price: 75, category: 'merchandise', image_url: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800&q=80', stock: 30, brand: 'Vortexa' },
    { id: 13, name: 'Vortexa Classic Hoodie', description: 'Classic pullover hoodie with logo', price: 70, category: 'merchandise', image_url: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800&q=80', stock: 35, brand: 'Vortexa' },
    { id: 14, name: 'Vortexa Zip-Up Hoodie', description: 'Zip-up hoodie with front pocket', price: 80, category: 'merchandise', image_url: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800&q=80', stock: 25, brand: 'Vortexa' },
    { id: 15, name: 'Vortexa Tour Hoodie', description: 'Limited edition tour hoodie', price: 85, category: 'merchandise', image_url: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800&q=80', stock: 20, brand: 'Vortexa' },
    // Additional
    { id: 16, name: 'Vortexa Guitar Pick Set', description: 'Set of guitar picks in various thicknesses', price: 15, category: 'merchandise', image_url: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=80', stock: 100, brand: 'Vortexa' },
    { id: 17, name: 'Vortexa Guitar Strap', description: 'Premium leather guitar strap', price: 45, category: 'merchandise', image_url: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=80', stock: 40, brand: 'Vortexa' },
    { id: 18, name: 'Vortexa Vinyl Record', description: 'Limited edition vinyl record', price: 50, category: 'merchandise', image_url: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800&q=80', stock: 25, brand: 'Vortexa' },
  ];

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const category = filter === 'all' ? '' : filter;
        const response = await axios.get('/api/products', {
          params: category ? { category } : {}
        });
        if (response.data && response.data.length > 0) {
          setProducts(response.data);
        } else {
          const filtered = filter === 'all' 
            ? mockProducts 
            : mockProducts.filter(p => p.category === filter);
          setProducts(filtered);
        }
      } catch (error) {
        console.error('Error fetching products:', error);
        const filtered = filter === 'all' 
          ? mockProducts 
          : mockProducts.filter(p => p.category === filter);
        setProducts(filtered);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [filter]);

  const handleCategoryClick = (category) => {
    setActiveCategory(category);
    if (category === 'GUITAR') {
      setFilter('guitar');
    } else if (category === 'T-SHIRT' || category === 'CAP' || category === 'HOODIE') {
      setFilter('merchandise');
    } else if (category === 'NEW') {
      setFilter('all');
    } else {
      setFilter('all');
    }
  };

  const filteredProducts = products;

  if (loading) {
    return (
      <div className="w-full min-h-screen flex items-center justify-center" style={{ backgroundColor: 'var(--theme-bg-primary)' }}>
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 mb-4" style={{ borderColor: 'var(--theme-border)' }}></div>
          <p className="text-xl font-mono" style={{ color: 'var(--theme-text-primary)' }}>Loading products...</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`w-full min-h-screen relative transition-all duration-1000 ease-in-out ${isPageLoaded ? 'opacity-100' : 'opacity-0'}`} style={{ backgroundColor: 'var(--theme-bg-primary)' }}>
      {/* Background Pattern */}
      <div className="halftone-bg"></div>
      <div className="cloud-formation cloud-top-left"></div>
      <div className="cloud-formation cloud-top-right"></div>
      <div className="cloud-formation cloud-bottom-left"></div>
      <div className="cloud-formation cloud-bottom-right"></div>

      {/* Products Section */}
      <section className={`relative z-10 py-16 pt-24 transition-all duration-1000 ease-in-out ${isPageLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
        <div className="max-w-7xl mx-auto px-4">
          {/* Category Filter Buttons */}
          <div className="flex flex-wrap gap-3 justify-center mb-12">
            {['NEW', 'T-SHIRT', 'CAP', 'HOODIE', 'GUITAR'].map((category) => {
              const isActive = 
                (category === 'NEW' && filter === 'all') ||
                (category === 'GUITAR' && filter === 'guitar') ||
                ((category === 'T-SHIRT' || category === 'CAP' || category === 'HOODIE') && filter === 'merchandise');
              
              return (
                <button
                  key={category}
                  onClick={() => handleCategoryClick(category)}
                  className={`px-6 py-2.5 text-xs sm:text-sm font-bold uppercase tracking-wider transition-all duration-300 ${
                    isActive
                      ? 'text-black bg-white border-2 border-white shadow-lg shadow-white/30 scale-105'
                      : 'text-white/70 bg-transparent border-2 border-white/20 hover:border-white/50 hover:text-white hover:bg-white/10'
                  }`}
                  style={{ borderRadius: '0' }}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Products Count & Sort */}
          {filteredProducts.length > 0 && (
            <div className="flex flex-col sm:flex-row justify-between items-center mb-10 gap-4">
              <p className="text-white/60 text-sm font-mono uppercase tracking-wider">
                {filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'} found
              </p>
            </div>
          )}

          {/* Products Grid */}
          {filteredProducts.length === 0 ? (
            <div className="text-center py-32">
              <div className="bg-gray-900/80 border border-white/10 px-12 py-16 inline-block backdrop-blur-sm">
                <p className="text-white/80 text-xl font-mono uppercase tracking-wider mb-3">No products found</p>
                <p className="text-white/50 text-sm font-mono">Try selecting a different category</p>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8">
              {filteredProducts.map((product, index) => (
                <div
                  key={product.id}
                  className="group relative"
                  onMouseEnter={() => setHoveredProduct(product.id)}
                  onMouseLeave={() => setHoveredProduct(null)}
                  style={{
                    animation: `fadeInUp 0.6s ease-out ${index * 0.05}s both`
                  }}
                >
                  {/* Product Image Container */}
                  <Link to={`/products/${product.id}`}>
                    <div className="relative overflow-hidden bg-white aspect-square mb-5 border-2 border-white/10 group-hover:border-white/30 transition-all duration-500">
                      <img
                        src={product.image_url || 'https://via.placeholder.com/400'}
                        alt={product.name}
                        className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110"
                      />
                      
                      {/* Gradient Overlay on Hover */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
                      
                      {/* Quick View Button */}
                      <div className={`absolute inset-0 flex items-center justify-center transition-all duration-300 ${
                        hoveredProduct === product.id ? 'opacity-100' : 'opacity-0'
                      }`}>
                        <div className="bg-black/80 backdrop-blur-sm px-6 py-3 border-2 border-white/30">
                          <button className="bg-white text-black px-8 py-3 font-bold text-xs uppercase tracking-wider hover:bg-gray-200 transition-all duration-300 flex items-center gap-2 transform hover:scale-105">
                            <FaEye />
                            <span>Quick view</span>
                          </button>
                        </div>
                      </div>

                      {/* Stock Badge */}
                      {product.stock === 0 && (
                        <div className="absolute top-4 right-4 bg-black/90 text-white px-4 py-2 text-xs font-bold uppercase border border-white/20">
                          Sold Out
                        </div>
                      )}

                      {/* New Badge */}
                      {index < 4 && (
                        <div className="absolute top-4 left-4 bg-white text-black px-3 py-1.5 text-xs font-bold uppercase">
                          NEW
                        </div>
                      )}
                    </div>
                  </Link>

                  {/* Product Info */}
                  <div className="space-y-2">
                    <Link to={`/products/${product.id}`}>
                      <h3 className="text-white text-base font-bold mb-1 hover:text-white/80 transition-colors uppercase tracking-wide line-clamp-2">
                        {product.name}
                      </h3>
                    </Link>
                    <div className="flex items-center justify-between">
                      <p className="text-white text-lg font-bold">
                        ${product.price.toLocaleString('en-US')}
                      </p>
                      <button
                        onClick={(e) => {
                          e.preventDefault();
                          addToCart(product);
                        }}
                        className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-white text-black px-4 py-2 text-xs font-bold uppercase hover:bg-gray-200 flex items-center gap-2"
                        style={{ borderRadius: '0' }}
                      >
                        <FaShoppingCart />
                        <span>Add</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
};

export default Products;
