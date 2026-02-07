"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation"; // Hook để chuyển trang
import { Search, Heart, User, Menu, Plane, ChevronRight, ClipboardList, LogOut, ChevronDown } from "lucide-react"; 

export default function Header() {
  const router = useRouter();
  
  // State quản lý User và Menu
  const [user, setUser] = useState<any>(null);
  const [isCategoryOpen, setIsCategoryOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

  // --- STATE MỚI CHO TÌM KIẾM & TIM ---
  const [keyword, setKeyword] = useState(""); // Lưu từ khóa tìm kiếm
  const [favCount, setFavCount] = useState(0); // Lưu số lượng tim

  // 1. Kiểm tra đăng nhập & Lấy số lượng tim
  useEffect(() => {
    const storedUser = localStorage.getItem("currentUser");
    if (storedUser) {
      const parsedUser = JSON.parse(storedUser);
      setUser(parsedUser);

      // 1. Hàm đếm số tim (Tách ra để dùng lại)
      const fetchFavCount = () => {
        fetch(`http://localhost:8080/api/favorites/count?userId=${parsedUser.id}`)
          .then((res) => res.json())
          .then((count) => setFavCount(count))
          .catch((err) => console.error("Lỗi đếm tim:", err));
      };

      // Gọi lần đầu khi vào trang
      fetchFavCount();

      // 2. Đăng ký lắng nghe sự kiện "favUpdate" từ TourCard
      window.addEventListener("favUpdate", fetchFavCount);

      // 3. Dọn dẹp khi component bị hủy (để tránh rò rỉ bộ nhớ)
      return () => {
        window.removeEventListener("favUpdate", fetchFavCount);
      };
    }
  }, []);

  // 2. Hàm Đăng xuất
  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    setUser(null);
    setIsUserMenuOpen(false);
    setFavCount(0); // Reset tim về 0
    router.push("/login");
  };

  // 3. HÀM XỬ LÝ TÌM KIẾM
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault(); // Chặn load lại trang
    if (keyword.trim()) {
      // Chuyển hướng sang trang tìm kiếm kèm từ khóa
      // encodeURIComponent giúp xử lý các ký tự đặc biệt hoặc tiếng Việt
      router.push(`/tours/search?keyword=${encodeURIComponent(keyword)}`);
      setKeyword(""); // (Tùy chọn) Xóa ô tìm kiếm sau khi enter
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white shadow-sm font-sans">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        
        {/* === 1. Logo === */}
        <div className="flex items-center gap-2">
          <Link href="/" className="flex items-center gap-2 text-2xl font-bold text-blue-600">
            <div className="flex items-center justify-center rounded bg-blue-600 p-1.5 text-white">
              <Plane size={20} />
            </div>
            VietTravell
          </Link>
        </div>

        {/* === 2. Menu & Search === */}
        <div className="hidden flex-1 items-center justify-center gap-8 md:flex">
          <nav className="flex gap-6 text-sm font-medium text-gray-700 relative">
            
            {/* Dropdown Danh Mục */}
            <div className="relative">
              <button 
                onClick={() => setIsCategoryOpen(!isCategoryOpen)}
                className="hover:text-blue-600 flex items-center gap-1 focus:outline-none transition-colors"
              >
                Danh mục <span className="text-[10px]">{isCategoryOpen ? '⌃' : '⌄'}</span>
              </button>

              {isCategoryOpen && (
                <div className="absolute left-0 mt-4 w-64 rounded-xl border border-gray-100 bg-white shadow-xl z-50 overflow-hidden">
                  <div className="flex flex-col py-1">
                    <Link href="/tours/domestic" className="flex items-center justify-between px-4 py-3 hover:bg-gray-50 border-b border-gray-50" onClick={() => setIsCategoryOpen(false)}>
                      <span className="text-gray-700">Tour trong nước</span>
                      <ChevronRight size={16} className="text-gray-400" />
                    </Link>
                    <Link href="/tours/international" className="flex items-center justify-between px-4 py-3 hover:bg-gray-50 border-b border-gray-50" onClick={() => setIsCategoryOpen(false)}>
                      <span className="text-gray-700">Tour nước ngoài</span>
                      <ChevronRight size={16} className="text-gray-400" />
                    </Link>
                    <Link href="/tours/all" className="flex items-center justify-between px-4 py-3 hover:bg-gray-50" onClick={() => setIsCategoryOpen(false)}>
                      <span className="text-gray-700">Tour trong và ngoài nước</span>
                      <ChevronRight size={16} className="text-gray-400" />
                    </Link>
                  </div>
                </div>
              )}
            </div>
            <Link href="/promotions" className="hover:text-blue-600 transition-colors">Khuyến mãi</Link>
          </nav>
          
          {/* --- THANH TÌM KIẾM (ĐÃ KÍCH HOẠT) --- */}
          <form onSubmit={handleSearch} className="relative w-full max-w-md">
            <input
              type="text"
              placeholder="Tìm kiếm điểm du lịch (VD: Hạ Long)..."
              className="w-full rounded-full border border-gray-300 bg-gray-50 px-5 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 transition-all pr-10"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)} // Lưu từ khóa khi gõ
            />
            <button type="submit" className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-blue-600">
              <Search size={18} />
            </button>
          </form>
        </div>

        {/* === 3. Actions === */}
        <div className="flex items-center gap-4">
          
          {/* Lịch sử */}
          <Link href="/bookings" className="relative text-gray-600 hover:text-blue-600 transition-colors p-2" title="Lịch sử đặt tour">
            <ClipboardList size={24} />
          </Link>

          {/* --- ICON TIM (SỐ LƯỢNG THỰC TẾ) --- */}
          <Link href="/favorites" className="relative text-gray-600 hover:text-red-500 transition-colors p-2" title="Tour yêu thích">
            <Heart size={24} />
            {/* Chỉ hiện số nếu lớn hơn 0 */}
            {favCount > 0 && (
              <span className="absolute top-0 right-0 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white border-2 border-white">
                {favCount}
              </span>
            )}
          </Link>
          
          {/* User Menu */}
          {user ? (
            <div className="relative hidden md:block">
              <button 
                onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                className="flex items-center gap-2 rounded-full border border-gray-200 pl-1 pr-3 py-1 hover:shadow-md transition-all"
              >
                <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-sm">
                  {user.fullName ? user.fullName.charAt(0).toUpperCase() : "U"}
                </div>
                <span className="text-sm font-medium text-gray-700 max-w-[100px] truncate">
                  {user.fullName}
                </span>
                <ChevronDown size={14} className="text-gray-400" />
              </button>

              {isUserMenuOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-100 rounded-xl shadow-lg z-50 overflow-hidden py-1">
                  <div className="px-4 py-3 border-b border-gray-50">
                    <p className="text-xs text-gray-500">Đăng nhập là</p>
                    <p className="font-bold text-gray-800 truncate">{user.phone}</p>
                  </div>
                  
                  <Link href="/profile" className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50" onClick={() => setIsUserMenuOpen(false)}>
                    <User size={16} /> Thông tin tài khoản
                  </Link>
                  <Link href="/bookings" className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50" onClick={() => setIsUserMenuOpen(false)}>
                    <ClipboardList size={16} /> Quản lý đơn hàng
                  </Link>
                  
                  <div className="border-t border-gray-50 mt-1">
                    <button 
                      onClick={handleLogout}
                      className="w-full flex items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50 text-left"
                    >
                      <LogOut size={16} /> Đăng xuất
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <Link href="/login" className="hidden rounded-lg bg-blue-600 px-5 py-2 text-sm font-bold text-white hover:bg-blue-700 md:flex items-center gap-2 transition-colors shadow-sm">
              <User size={18} />
              Đăng nhập
            </Link>
          )}

          {/* Menu Mobile */}
          <button className="md:hidden text-gray-700 p-2">
            <Menu size={24} />
          </button>
        </div>
      </div>
    </header>
  );
}