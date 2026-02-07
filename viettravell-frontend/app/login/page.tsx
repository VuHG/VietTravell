"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation"; // 1. Import useRouter để chuyển trang

export default function LoginPage() {
  const router = useRouter();

  // 2. State quản lý dữ liệu và trạng thái
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // 3. Hàm xử lý Đăng Nhập
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(""); // Xóa lỗi cũ
    setLoading(true); // Bật trạng thái loading

    try {
      // Gọi API Backend (Lưu ý: Backend phải hỗ trợ đăng nhập bằng 'phone')
      const res = await fetch("http://localhost:8080/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          phone: phone, 
          password: password 
        }),
      });

      if (res.ok) {
        // Lấy dữ liệu user trả về
        const userData = await res.json();
        
        // Lưu vào LocalStorage
        localStorage.setItem("currentUser", JSON.stringify(userData));
        
        // Thông báo và chuyển hướng
        alert(`Đăng nhập thành công! Xin chào ${userData.fullName}`);
        window.location.href = "/"; // Refresh để cập nhật Header
      } else {
        // Xử lý khi đăng nhập sai
        const data = await res.json().catch(() => ({})); // Phòng trường hợp backend không trả json
        setError(data.message || "Số điện thoại hoặc mật khẩu không chính xác!");
      }
    } catch (err) {
      setError("Lỗi kết nối đến máy chủ. Vui lòng thử lại sau.");
      console.error(err);
    } finally {
      setLoading(false); // Tắt loading
    }
  };

  return (
    <div className="flex min-h-[calc(100vh-150px)] items-center justify-center bg-gray-50 px-4 py-12">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg">
        {/* 1. Logo và Tên thương hiệu VietTravell */}
        <div className="mb-8 flex flex-col items-center">
          <Link href="/" className="flex items-center gap-3 text-3xl font-bold text-blue-600">
            {/* Icon Laptop giả lập logo */}
            <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100">
              ✈️
            </span>
            VietTravell
          </Link>
          <h1 className="mt-6 text-2xl font-bold text-gray-800">ĐĂNG NHẬP</h1>
          
          {/* --- KHU VỰC HIỂN THỊ LỖI (MỚI THÊM) --- */}
          {error && (
            <div className="mt-4 w-full rounded bg-red-50 border border-red-200 p-3 text-sm text-red-600 text-center">
              {error}
            </div>
          )}
        </div>

        {/* 2. Form Đăng nhập */}
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="phone" className="mb-2 block text-sm font-bold text-gray-700">
              Số điện thoại
            </label>
            <input
              id="phone"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Nhập số điện thoại của bạn"
              className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600"
              required
            />
          </div>

          <div>
            <label htmlFor="password" className="mb-2 block text-sm font-bold text-gray-700">
              Mật Khẩu
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Nhập mật khẩu của bạn"
              className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading} // Khóa nút khi đang tải
            className={`w-full rounded-lg bg-blue-600 py-3 text-lg font-bold text-white transition-colors hover:bg-blue-700 ${loading ? 'opacity-70 cursor-not-allowed' : ''}`}
          >
            {loading ? "ĐANG XỬ LÝ..." : "ĐĂNG NHẬP"}
          </button>
        </form>

        {/* 3. Các liên kết phụ */}
        <div className="mt-6 text-center text-sm">
          <Link href="#" className="text-blue-600 hover:underline">
            Quên mật khẩu?
          </Link>
        </div>
        {/* Ở cuối file login/page.tsx */}
        <div className="mt-4 text-center text-sm">
          <span>Chưa có tài khoản? </span>
          <Link href="/register" className="font-bold text-blue-600 hover:underline">
            Đăng ký ngay
          </Link>
        </div>

        {/* 4. Đăng nhập bằng Google/Zalo */}
        <div className="my-6 flex items-center">
          <div className="h-px flex-1 bg-gray-300"></div>
          <span className="px-4 text-sm text-gray-500">Hoặc đăng nhập bằng</span>
          <div className="h-px flex-1 bg-gray-300"></div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <button className="flex items-center justify-center gap-2 rounded-lg border border-gray-300 py-2.5 transition-colors hover:bg-gray-50">
            <img src="https://www.svgrepo.com/show/475656/google-color.svg" alt="Google" className="h-5 w-5" />
            <span className="font-medium text-gray-700">Google</span>
          </button>
          <button className="flex items-center justify-center gap-2 rounded-lg border border-gray-300 py-2.5 transition-colors hover:bg-gray-50">
            <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/9/9f/Zalo_logo_2024.svg/1200px-Zalo_logo_2024.svg.png" alt="Zalo" className="h-5 w-5" />
            <span className="font-medium text-blue-600">Zalo</span>
          </button>
        </div>
      </div>
    </div>
  );
}