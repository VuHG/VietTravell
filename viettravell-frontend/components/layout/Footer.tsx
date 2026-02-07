export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          {/* Cột 1: Thông tin */}
          <div>
            <h3 className="mb-4 text-lg font-bold text-white">Về VietTravell</h3>
            <p className="text-sm leading-relaxed">
              Website đặt tour du lịch hàng đầu Việt Nam. Tích hợp AI tư vấn thông minh giúp bạn chọn hành trình ưng ý nhất.
            </p>
          </div>
          
          {/* Cột 2: Hỗ trợ */}
          <div>
            <h3 className="mb-4 text-lg font-bold text-white">Hỗ trợ khách hàng</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-blue-400">Hướng dẫn đặt tour</a></li>
              <li><a href="#" className="hover:text-blue-400">Chính sách bảo mật</a></li>
              <li><a href="#" className="hover:text-blue-400">Câu hỏi thường gặp</a></li>
            </ul>
          </div>

          {/* Cột 3: Liên hệ */}
          <div>
            <h3 className="mb-4 text-lg font-bold text-white">Liên hệ</h3>
            <ul className="space-y-2 text-sm">
              <li>📍 Số 123, đường ABC, Hà Nội</li>
              <li>📞 1900 1234</li>
              <li>📧 support@viettravell.com</li>
            </ul>
          </div>
          
          {/* Cột 4: Đăng ký tin */}
          <div>
            <h3 className="mb-4 text-lg font-bold text-white">Nhận khuyến mãi</h3>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="Email của bạn" 
                className="w-full rounded bg-slate-800 px-3 py-2 text-sm text-white focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
              <button className="rounded bg-blue-600 px-4 py-2 text-sm font-bold text-white hover:bg-blue-700">Gửi</button>
            </div>
          </div>
        </div>
        
        <div className="mt-8 border-t border-slate-800 pt-8 text-center text-sm">
          © 2026 VietTravell. Dự án thực tập tốt nghiệp của Phạm Quý Vũ.
        </div>
      </div>
    </footer>
  );
}