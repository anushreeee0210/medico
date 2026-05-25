// 169 and 64 change for logo
import React, { useState, useEffect, useMemo } from 'react';
import ProductCard from './components/ProductCard';
import { productsData } from './data';

const App = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Filter & Sort States
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortOption, setSortOption] = useState('name-asc');

  const categories = ['All', 'Medicines', 'Medical Equipment', 'Health Supplements', 'Personal Care'];

  // Simulate API fetch loading state
  useEffect(() => {
    const fetchProducts = () => {
      setTimeout(() => {
        setProducts(productsData);
        setLoading(false);
      }, 800); // 800ms loading simulation
    };
    fetchProducts();
  }, []);

  // Process data (Filter -> Search -> Sort)
  const processedProducts = useMemo(() => {
    let result = [...products];

    // 1. Filter by Category
    if (selectedCategory !== 'All') {
      result = result.filter(p => p.category === selectedCategory);
    }

    // 2. Filter by Search Query
    if (searchQuery.trim()) {
      result = result.filter(p => 
        p.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // 3. Sort
    result.sort((a, b) => {
      switch (sortOption) {
        case 'price-asc': return a.price - b.price;
        case 'price-desc': return b.price - a.price;
        case 'name-asc': return a.name.localeCompare(b.name);
        case 'name-desc': return b.name.localeCompare(a.name);
        case 'category': return a.category.localeCompare(b.category);
        default: return 0;
      }
    });

    return result;
  }, [products, searchQuery, selectedCategory, sortOption]);

  return (
    <div className="min-h-screen bg-gray-50 font-sans flex flex-col">
      
      {/* Sticky Navbar */}
      <nav className="sticky top-0 z-50 bg-white shadow-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2 cursor-pointer">
              {/* UPDATED: Navbar Logo */}
              <img src="/images/logo1.jpeg" alt="" className="h-10 w-auto" />
              <span className="text-xl font-bold text-gray-800">Parijat Enterprises</span>
            </div>
            
            {/* Desktop Nav Links */}
            <div className="hidden md:flex space-x-8">
              <a href="www.google.com" className="text-gray-600 hover:text-blue-600 font-medium transition">Home</a>
              <a href="#" className="text-gray-600 hover:text-blue-600 font-medium transition">Shop</a>
              <a href="#" className="text-gray-600 hover:text-blue-600 font-medium transition">About</a>
              <a href="#" className="text-gray-600 hover:text-blue-600 font-medium transition">Contact</a>
            </div>

            {/* Mobile Menu Button (Placeholder) */}
            <div className="md:hidden flex items-center">
              <button className="text-gray-600 hover:text-gray-900 focus:outline-none">
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"/>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        
        {/* Controls Section (Search, Filter, Sort) */}
        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 mb-8 flex flex-col md:flex-row gap-4 items-center justify-between">
          
          {/* Search Bar */}
          <div className="w-full md:w-1/3 relative">
            <input 
              type="text" 
              placeholder="Search products..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-4 pr-10 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
            />
          </div>

          <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
            {/* Category Filter */}
            <select 
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full sm:w-auto px-4 py-2 border border-gray-300 rounded-lg bg-white focus:ring-2 focus:ring-blue-500 outline-none cursor-pointer"
            >
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>

            {/* Sorting Options */}
            <select 
              value={sortOption}
              onChange={(e) => setSortOption(e.target.value)}
              className="w-full sm:w-auto px-4 py-2 border border-gray-300 rounded-lg bg-white focus:ring-2 focus:ring-blue-500 outline-none cursor-pointer"
            >
              <option value="name-asc">Name (A-Z)</option>
              <option value="name-desc">Name (Z-A)</option>
              <option value="price-asc">Price (Low to High)</option>
              <option value="price-desc">Price (High to Low)</option>
              <option value="category">Category</option>
            </select>
          </div>
        </div>

        {/* Product Grid / Loading / Empty States */}
        {loading ? (
          // Loading State
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        ) : processedProducts.length === 0 ? (
          // Empty State
          <div className="text-center py-20 bg-white rounded-xl border border-gray-100 shadow-sm">
            <h2 className="text-2xl font-bold text-gray-700 mb-2">No products found</h2>
            <p className="text-gray-500">Try adjusting your search or filters to find what you're looking for.</p>
            <button 
              onClick={() => {setSearchQuery(''); setSelectedCategory('All');}}
              className="mt-4 text-blue-600 hover:underline font-medium"
            >
              Clear all filters
            </button>
          </div>
        ) : (
          // Products Grid
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {processedProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-10 mt-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              {/* UPDATED: Footer Logo */}
              <img src="/images/logo1.jpeg" alt="" className="h-8 w-auto" />
              <span className="text-xl font-bold text-white">Parijat Enterprises</span>
            </div>
            <p className="text-sm text-gray-400">Providing top-quality medical supplies, supplements, and personal care products directly to your door.</p>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-4">Contact Us</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>123 Health Avenue, MedCity, MC 10001</li>
              <li>Email: support@medicaredirect.com</li>
              <li>Phone: +1 (800) 123-4567</li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-4">Follow Us</h4>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-white transition">Facebook</a>
              <a href="#" className="hover:text-white transition">Twitter</a>
              <a href="#" className="hover:text-white transition">Instagram</a>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 pt-8 border-t border-gray-800 text-sm text-center text-gray-500">
          &copy; {new Date().getFullYear()} MediCare Direct. All rights reserved.
        </div>
      </footer>
    </div>
  );
};

export default App;