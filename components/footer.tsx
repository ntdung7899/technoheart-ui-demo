import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

export function Footer() {
  return (
    <footer className="border-t border-slate-800/80 bg-[#030610] pt-20 pb-10 px-6 mt-auto">
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-12 mb-16">
        <div className="col-span-2 lg:col-span-2">
          <div className="flex items-center gap-2 mb-6">
            <Image src="https://technoheartg9.com/uploads/logo/logo-techno-web.png" alt="Logo" width={150} height={40} className="object-contain" referrerPolicy="no-referrer" />
          </div>
          <p className="text-slate-400 text-sm leading-relaxed max-w-sm mb-6">
            Thúc đẩy nhân loại thông qua nghiên cứu khoa học nghiêm ngặt và đổi mới công nghệ ứng dụng.
          </p>
          <div className="flex gap-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="w-10 h-10 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center hover:border-yellow-400 hover:text-yellow-400 transition-colors cursor-pointer text-slate-400">
                <div className="w-4 h-4 bg-current rounded-sm" />
              </div>
            ))}
          </div>
        </div>
        
        <div>
          <h4 className="font-semibold mb-6 text-white">Công ty</h4>
          <ul className="space-y-4 text-sm text-slate-400">
            <li><Link href="#" className="hover:text-yellow-400 transition-colors">Về chúng tôi</Link></li>
            <li><Link href="#" className="hover:text-yellow-400 transition-colors">Ban lãnh đạo</Link></li>
            <li><Link href="#" className="hover:text-yellow-400 transition-colors">Tuyển dụng</Link></li>
            <li><Link href="#" className="hover:text-yellow-400 transition-colors">Báo chí</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-6 text-white">Nghiên cứu</h4>
          <ul className="space-y-4 text-sm text-slate-400">
            <li><Link href="#" className="hover:text-yellow-400 transition-colors">Ấn phẩm</Link></li>
            <li><Link href="#" className="hover:text-yellow-400 transition-colors">Phòng thí nghiệm</Link></li>
            <li><Link href="#" className="hover:text-yellow-400 transition-colors">Mã nguồn mở</Link></li>
            <li><Link href="#" className="hover:text-yellow-400 transition-colors">Tài trợ</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-6 text-white">Pháp lý</h4>
          <ul className="space-y-4 text-sm text-slate-400">
            <li><Link href="#" className="hover:text-yellow-400 transition-colors">Chính sách bảo mật</Link></li>
            <li><Link href="#" className="hover:text-yellow-400 transition-colors">Điều khoản dịch vụ</Link></li>
            <li><Link href="#" className="hover:text-yellow-400 transition-colors">Chính sách Cookie</Link></li>
            <li><Link href="#" className="hover:text-yellow-400 transition-colors">Bảo mật</Link></li>
          </ul>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto pt-8 border-t border-slate-800/50 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
        <p>© {new Date().getFullYear()} TechSci Corporation. Đã đăng ký bản quyền.</p>
        <div className="flex gap-6">
          <span>Chứng nhận ISO 27001</span>
          <span>Trung hòa Carbon</span>
        </div>
      </div>
    </footer>
  );
}
