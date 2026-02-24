'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { products, categories } from '@/lib/mock-data';
import Link from 'next/link';
import Image from 'next/image';
import { ShoppingCart, Filter, Search } from 'lucide-react';
import * as motion from 'motion/react-client';

function ProductsContent() {
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get('category');
  
  const [activeCategoryState, setActiveCategoryState] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const activeCategory = categoryParam || activeCategoryState;

  const handleCategoryChange = (catId: string) => {
    setActiveCategoryState(catId);
    // In a real app, we might want to update the URL here, but for now we'll just use state
    // if there's a categoryParam, we should probably clear it to allow state to take over
    if (categoryParam) {
      window.history.pushState({}, '', '/products');
    }
  };

  const filteredProducts = products.filter(product => {
    const matchesCategory = activeCategory === 'all' || product.category === activeCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          product.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="pt-32 pb-24 px-6 max-w-7xl mx-auto">
      <div className="mb-12">
        <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">Sản phẩm của chúng tôi</h1>
        <p className="text-slate-400 text-lg max-w-2xl">
          Khám phá các giải pháp công nghệ và chăm sóc sức khỏe tiên tiến nhất, được thiết kế để nâng tầm cuộc sống của bạn.
        </p>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Sidebar / Filters */}
        <div className="w-full md:w-64 shrink-0 space-y-8">
          <div>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input 
                type="text" 
                placeholder="Tìm kiếm sản phẩm..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 rounded-xl py-2.5 pl-10 pr-4 text-sm focus:outline-none focus:border-sky-500 transition-colors"
              />
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
              <Filter className="w-4 h-4" /> Danh mục
            </h3>
            <div className="space-y-2">
              <button 
                onClick={() => handleCategoryChange('all')}
                className={`w-full text-left px-4 py-2 rounded-lg text-sm transition-colors ${activeCategory === 'all' ? 'bg-sky-500/20 text-sky-400 font-medium' : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'}`}
              >
                Tất cả sản phẩm
              </button>
              {categories.map(cat => (
                <button 
                  key={cat.id}
                  onClick={() => handleCategoryChange(cat.id)}
                  className={`w-full text-left px-4 py-2 rounded-lg text-sm transition-colors ${activeCategory === cat.id ? 'bg-sky-500/20 text-sky-400 font-medium' : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'}`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Product Grid */}
        <div className="flex-1">
          {filteredProducts.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product, i) => (
                <motion.div 
                  key={product.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3, delay: i * 0.05 }}
                  className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden hover:border-slate-700 transition-all group flex flex-col"
                >
                  <Link href={`/products/${product.id}`} className="relative aspect-square overflow-hidden bg-slate-800 block">
                    <Image 
                      src={product.image} 
                      alt={product.name} 
                      fill 
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                  </Link>
                  <div className="p-5 flex flex-col flex-1">
                    <div className="text-xs text-sky-400 mb-2 font-medium">
                      {categories.find(c => c.id === product.category)?.name}
                    </div>
                    <Link href={`/products/${product.id}`}>
                      <h3 className="text-lg font-bold mb-2 group-hover:text-sky-400 transition-colors line-clamp-2">{product.name}</h3>
                    </Link>
                    <p className="text-slate-400 text-sm mb-4 flex-1 line-clamp-2">{product.description}</p>
                    <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-800">
                      <span className="text-lg font-bold text-white">{product.price.toLocaleString('vi-VN')} ₫</span>
                      <button className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-sky-500 hover:text-white transition-colors">
                        <ShoppingCart className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-slate-900/50 rounded-2xl border border-slate-800 border-dashed">
              <p className="text-slate-400 text-lg">Không tìm thấy sản phẩm nào phù hợp.</p>
              <button 
                onClick={() => { handleCategoryChange('all'); setSearchQuery(''); }}
                className="mt-4 text-sky-400 hover:text-sky-300 font-medium"
              >
                Xóa bộ lọc
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense fallback={<div className="pt-32 pb-24 px-6 text-center">Đang tải...</div>}>
      <ProductsContent />
    </Suspense>
  );
}
