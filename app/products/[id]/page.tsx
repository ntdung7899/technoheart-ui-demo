'use client';

import React from 'react';
import { useParams, useRouter } from 'next/navigation';
import { products, categories } from '@/lib/mock-data';
import Image from 'next/image';
import { ShoppingCart, ArrowLeft, Check, Shield, Truck, RefreshCw } from 'lucide-react';
import * as motion from 'motion/react-client';

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const productId = params.id as string;

  const product = products.find(p => p.id === productId);

  if (!product) {
    return (
      <div className="pt-32 pb-24 px-6 max-w-7xl mx-auto text-center">
        <h1 className="text-3xl font-bold mb-4">Không tìm thấy sản phẩm</h1>
        <button 
          onClick={() => router.push('/products')}
          className="text-sky-400 hover:text-sky-300 flex items-center justify-center gap-2 mx-auto"
        >
          <ArrowLeft className="w-4 h-4" /> Quay lại danh sách sản phẩm
        </button>
      </div>
    );
  }

  const category = categories.find(c => c.id === product.category);

  return (
    <div className="pt-32 pb-24 px-6 max-w-7xl mx-auto">
      <button 
        onClick={() => router.back()}
        className="text-slate-400 hover:text-white flex items-center gap-2 mb-8 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" /> Quay lại
      </button>

      <div className="grid md:grid-cols-2 gap-12 lg:gap-20">
        {/* Product Image */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="relative aspect-square rounded-3xl overflow-hidden bg-slate-900 border border-slate-800"
        >
          <Image 
            src={product.image} 
            alt={product.name} 
            fill 
            className="object-cover"
            referrerPolicy="no-referrer"
          />
        </motion.div>

        {/* Product Info */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex flex-col"
        >
          <div className="mb-6">
            <div className="text-sky-400 font-medium mb-2">{category?.name}</div>
            <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">{product.name}</h1>
            <div className="text-3xl font-bold text-white mb-6">
              {product.price.toLocaleString('vi-VN')} ₫
            </div>
            <p className="text-slate-400 text-lg leading-relaxed">
              {product.description}
            </p>
          </div>

          <div className="space-y-4 mb-8 py-6 border-y border-slate-800">
            <div className="flex items-center gap-3 text-slate-300">
              <div className="w-8 h-8 rounded-full bg-sky-500/10 flex items-center justify-center text-sky-400 shrink-0">
                <Check className="w-4 h-4" />
              </div>
              <span>Sản phẩm chính hãng 100%</span>
            </div>
            <div className="flex items-center gap-3 text-slate-300">
              <div className="w-8 h-8 rounded-full bg-sky-500/10 flex items-center justify-center text-sky-400 shrink-0">
                <Shield className="w-4 h-4" />
              </div>
              <span>Bảo hành 12 tháng từ nhà sản xuất</span>
            </div>
            <div className="flex items-center gap-3 text-slate-300">
              <div className="w-8 h-8 rounded-full bg-sky-500/10 flex items-center justify-center text-sky-400 shrink-0">
                <Truck className="w-4 h-4" />
              </div>
              <span>Miễn phí vận chuyển toàn quốc</span>
            </div>
            <div className="flex items-center gap-3 text-slate-300">
              <div className="w-8 h-8 rounded-full bg-sky-500/10 flex items-center justify-center text-sky-400 shrink-0">
                <RefreshCw className="w-4 h-4" />
              </div>
              <span>Đổi trả miễn phí trong 7 ngày</span>
            </div>
          </div>

          <div className="flex gap-4 mt-auto">
            <button className="flex-1 bg-yellow-400 hover:bg-yellow-500 text-slate-950 px-8 py-4 rounded-full font-bold transition-all hover:shadow-[0_0_20px_rgba(250,204,21,0.4)] flex items-center justify-center gap-2">
              Mua ngay
            </button>
            <button className="px-8 py-4 rounded-full font-bold text-white border border-slate-700 hover:bg-slate-800 transition-colors flex items-center justify-center gap-2">
              <ShoppingCart className="w-5 h-5" />
              Thêm vào giỏ
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
