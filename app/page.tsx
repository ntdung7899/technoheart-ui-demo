'use client';

import React from 'react';
import * as motion from 'motion/react-client';
import { 
  ArrowRight, 
  Microscope, 
  Cpu, 
  Globe2, 
  Atom, 
  Network, 
  Lightbulb, 
  ChevronRight,
  ShoppingCart
} from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { products } from '@/lib/mock-data';

export default function Page() {
  const strategicProducts = products.filter(p => p.isStrategic);

  return (
    <main>
        {/* Hero Section */}
        <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 px-6 overflow-hidden">
          {/* Background Gradients */}
          <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-sky-500/20 rounded-full blur-[120px] -z-10 mix-blend-screen" />
          <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-blue-600/20 rounded-full blur-[150px] -z-10 mix-blend-screen" />
          
          <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="flex flex-col gap-6"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800/50 border border-slate-700/50 w-fit">
                <span className="w-2 h-2 rounded-full bg-yellow-400 animate-pulse" />
                <span className="text-xs font-medium text-slate-300 uppercase tracking-wider">Tiên phong tương lai</span>
              </div>
              <h1 className="font-display text-5xl md:text-7xl font-bold leading-[1.1] tracking-tight">
                Thúc đẩy <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-blue-600">Nhân loại</span> <br/>
                Bằng Khoa học.
              </h1>
              <p className="text-lg text-slate-400 max-w-xl leading-relaxed">
                Chúng tôi thu hẹp khoảng cách giữa nghiên cứu lý thuyết và các giải pháp công nghệ thực tiễn, xây dựng cơ sở hạ tầng cho những đột phá của ngày mai.
              </p>
              <div className="flex flex-wrap items-center gap-4 mt-4">
                <button className="bg-yellow-400 hover:bg-yellow-500 text-slate-950 px-8 py-4 rounded-full font-semibold transition-all hover:shadow-[0_0_20px_rgba(250,204,21,0.4)] flex items-center gap-2 group">
                  Khám phá công việc
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
                <button className="px-8 py-4 rounded-full font-semibold text-white border border-slate-700 hover:bg-slate-800/50 transition-colors">
                  Đọc Tuyên ngôn
                </button>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="relative aspect-square md:aspect-[4/3] rounded-3xl overflow-hidden border border-slate-800 shadow-[0_0_40px_rgba(14,165,233,0.15)]"
            >
              <Image 
                src="https://picsum.photos/1200/900?random=1" 
                alt="Scientific Research" 
                fill 
                className="object-cover opacity-80 mix-blend-luminosity hover:mix-blend-normal transition-all duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#060B19] via-transparent to-transparent" />
            </motion.div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-24 px-6 bg-slate-900/20 border-y border-slate-800/50">
          <div className="max-w-7xl mx-auto">
            <div className="grid md:grid-cols-3 gap-12">
              <div className="md:col-span-1">
                <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">Chúng tôi là ai</h2>
                <div className="w-12 h-1 bg-yellow-400 rounded-full mb-6" />
                <p className="text-slate-400 leading-relaxed">
                  Được thành lập bởi một tập đoàn gồm các nhà nghiên cứu và kỹ sư hàng đầu, TechSci Corp tận tâm giải quyết các thách thức phức tạp nhất mà loài người và hành tinh của chúng ta đang phải đối mặt.
                </p>
              </div>
              <div className="md:col-span-2 grid sm:grid-cols-2 gap-6">
                {[
                  { icon: Microscope, title: 'Nghiên cứu chuyên sâu', desc: 'Khám phá khoa học cơ bản trong cơ học lượng tử và công nghệ sinh học.' },
                  { icon: Globe2, title: 'Quy mô toàn cầu', desc: 'Triển khai các giải pháp tác động đến hàng tỷ sinh mạng trên khắp hành tinh.' },
                  { icon: Network, title: 'Kết nối liên thông', desc: 'Xây dựng các hệ thống giao tiếp liền mạch qua những khoảng cách rộng lớn.' },
                  { icon: Lightbulb, title: 'Ưu tiên đổi mới', desc: 'Nuôi dưỡng một nền văn hóa nơi những ý tưởng bất khả thi trở thành hiện thực.' }
                ].map((item, i) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 p-6 rounded-2xl hover:border-slate-700 transition-colors group"
                  >
                    <div className="w-12 h-12 bg-slate-800 rounded-xl flex items-center justify-center mb-4 group-hover:bg-slate-700 transition-colors">
                      <item.icon className="w-6 h-6 text-yellow-400" />
                    </div>
                    <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                    <p className="text-sm text-slate-400 leading-relaxed">{item.desc}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Products Section */}
        <section id="products" className="py-32 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">Sáng kiến cốt lõi</h2>
              <p className="text-slate-400 max-w-2xl mx-auto text-lg">
                Hệ sinh thái sản phẩm của chúng tôi được thiết kế để đẩy nhanh tiến bộ của con người trên nhiều lĩnh vực.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                { title: 'Nexus Core', category: 'Máy tính', img: '2', desc: 'Bộ xử lý lượng tử thế hệ tiếp theo cho các mô phỏng phức tạp.' },
                { title: 'Aether Net', category: 'Cơ sở hạ tầng', img: '3', desc: 'Mạng lưới truyền thông độ trễ thấp toàn cầu được cung cấp bởi ánh sáng.' },
                { title: 'BioSynth', category: 'Chăm sóc sức khỏe', img: '4', desc: 'Phương pháp trị liệu có thể lập trình phù hợp với hồ sơ di truyền của từng cá nhân.' }
              ].map((product, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.2 }}
                  className="group relative rounded-3xl overflow-hidden bg-slate-900 border border-slate-800 hover:border-sky-500/50 transition-all duration-500 hover:shadow-[0_0_30px_rgba(14,165,233,0.1)]"
                >
                  <div className="aspect-[4/3] relative overflow-hidden">
                    <Image 
                      src={`https://picsum.photos/800/600?random=${product.img}`} 
                      alt={product.title} 
                      fill 
                      className="object-cover opacity-70 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-8">
                    <div className="text-xs font-bold text-yellow-400 uppercase tracking-wider mb-2">{product.category}</div>
                    <h3 className="text-2xl font-display font-bold mb-2">{product.title}</h3>
                    <p className="text-slate-400 text-sm mb-6 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">{product.desc}</p>
                    <button className="flex items-center gap-2 text-sm font-semibold text-white group-hover:text-sky-400 transition-colors">
                      Tìm hiểu thêm <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Technology Section */}
        <section id="technology" className="py-24 px-6 bg-[#0a1128] relative overflow-hidden">
          <div className="absolute right-0 top-0 w-1/2 h-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-sky-900/20 via-transparent to-transparent pointer-events-none" />
          
          <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
            <div className="order-2 md:order-1 relative">
              <div className="absolute inset-0 bg-gradient-to-r from-sky-500/20 to-blue-600/20 blur-3xl rounded-full" />
              <div className="relative bg-slate-900/80 backdrop-blur-xl border border-slate-700/50 rounded-3xl p-8 shadow-2xl">
                <div className="flex items-center gap-4 mb-8 pb-8 border-b border-slate-800">
                  <Cpu className="w-10 h-10 text-yellow-400" />
                  <div>
                    <div className="text-sm text-slate-400">Kiến trúc</div>
                    <div className="text-xl font-bold font-display">AI Thần kinh - Ký hiệu</div>
                  </div>
                </div>
                <div className="space-y-6">
                  {[
                    { label: 'Tốc độ xử lý', value: '1.2 ExaFLOPS' },
                    { label: 'Hiệu suất năng lượng', value: '450 GFLOPS/W' },
                    { label: 'Độ trễ mạng', value: '< 2ms Toàn cầu' }
                  ].map((stat, i) => (
                    <div key={i}>
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-slate-400">{stat.label}</span>
                        <span className="font-mono text-sky-400">{stat.value}</span>
                      </div>
                      <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          whileInView={{ width: '100%' }}
                          viewport={{ once: true }}
                          transition={{ duration: 1.5, delay: i * 0.2 }}
                          className="h-full bg-gradient-to-r from-sky-400 to-blue-600"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="order-1 md:order-2">
              <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">Ngăn xếp công nghệ độc quyền</h2>
              <p className="text-slate-400 text-lg mb-8 leading-relaxed">
                Chúng tôi không chỉ sử dụng công nghệ tiên tiến; chúng tôi phát minh ra nó. Cách tiếp cận toàn diện của chúng tôi đảm bảo hiệu suất và bảo mật chưa từng có từ cấp độ silicon lên đến lớp ứng dụng.
              </p>
              <ul className="space-y-4">
                {[
                  'Silicon tùy chỉnh được thiết kế cho khối lượng công việc AI',
                  'Giao thức mã hóa kháng lượng tử',
                  'Mạng lưới điện toán biên phân tán',
                  'Trung tâm dữ liệu không carbon'
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <div className="mt-1 w-5 h-5 rounded-full bg-sky-500/20 flex items-center justify-center shrink-0">
                      <div className="w-2 h-2 rounded-full bg-sky-400" />
                    </div>
                    <span className="text-slate-300">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Vision Section */}
        <section id="vision" className="py-32 px-6 text-center">
          <div className="max-w-4xl mx-auto">
            <Atom className="w-16 h-16 text-yellow-400 mx-auto mb-8 opacity-80" />
            <h2 className="font-display text-4xl md:text-6xl font-bold mb-8 leading-tight">
              &quot;Chúng tôi hình dung một tương lai nơi công nghệ khuếch đại tiềm năng con người thay vì thay thế nó.&quot;
            </h2>
            <p className="text-xl text-slate-400 mb-12">
              Tiến sĩ Elena Rostova, Nhà khoa học trưởng
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-slate-800 pt-12">
              {[
                { value: '50+', label: 'Phòng thí nghiệm' },
                { value: '200+', label: 'Bằng sáng chế' },
                { value: '12', label: 'Trung tâm toàn cầu' },
                { value: '10k+', label: 'Trí tuệ xuất chúng' }
              ].map((stat, i) => (
                <div key={i}>
                  <div className="text-4xl font-display font-bold text-white mb-2">{stat.value}</div>
                  <div className="text-sm text-slate-500 uppercase tracking-wider">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Strategic Products Section */}
        <section className="py-24 px-6 bg-slate-900/30 border-y border-slate-800/50">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
              <div>
                <h2 className="font-display text-4xl font-bold mb-4">Sản phẩm nổi bật</h2>
                <p className="text-slate-400 max-w-2xl">
                  Khám phá các dòng sản phẩm chiến lược mang tính đột phá của chúng tôi, được thiết kế để nâng cao chất lượng cuộc sống.
                </p>
              </div>
              <Link href="/products" className="text-yellow-400 hover:text-yellow-300 font-semibold flex items-center gap-2 transition-colors">
                Xem tất cả sản phẩm <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {strategicProducts.map((product, i) => (
                <motion.div 
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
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
                    <div className="absolute top-4 right-4 bg-yellow-400 text-slate-950 text-xs font-bold px-3 py-1 rounded-full">
                      Bán chạy
                    </div>
                  </Link>
                  <div className="p-6 flex flex-col flex-1">
                    <Link href={`/products/${product.id}`}>
                      <h3 className="text-xl font-bold mb-2 group-hover:text-sky-400 transition-colors">{product.name}</h3>
                    </Link>
                    <p className="text-slate-400 text-sm mb-4 flex-1">{product.description}</p>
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
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 px-6">
          <div className="max-w-5xl mx-auto bg-gradient-to-br from-blue-900/40 to-slate-900 border border-slate-700/50 rounded-[2.5rem] p-12 md:p-20 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-[url('https://picsum.photos/1000/500?random=5')] opacity-10 mix-blend-overlay object-cover" />
            <div className="relative z-10">
              <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">Sẵn sàng định hình tương lai?</h2>
              <p className="text-lg text-slate-300 max-w-2xl mx-auto mb-10">
                Tham gia mạng lưới các đối tác, nhà nghiên cứu và những người có tầm nhìn của chúng tôi. Cùng nhau, chúng ta có thể đẩy nhanh tốc độ đổi mới của con người.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <button className="w-full sm:w-auto bg-yellow-400 hover:bg-yellow-500 text-slate-950 px-8 py-4 rounded-full font-bold transition-all hover:shadow-[0_0_20px_rgba(250,204,21,0.4)]">
                  Trở thành Đối tác
                </button>
                <button className="w-full sm:w-auto px-8 py-4 rounded-full font-bold text-white border border-slate-600 hover:bg-slate-800 transition-colors">
                  Xem Vị trí đang tuyển
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>
  );
}
