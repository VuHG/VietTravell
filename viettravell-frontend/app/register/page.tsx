"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation"; // Dùng để chuyển trang
import { Monitor } from "lucide-react";

export default function RegisterPage() {
  const router = useRouter();
  
  // 1. Khai báo State để lưu dữ liệu người dùng nhập
  const [formData, setFormData] = useState({
    fullName: "",
    dob: "",
    phone: "",
    email: "",
    password: "",
    confirmPassword: "" // Thêm trường này để check khớp mật khẩu
  });

  const [error, setError] = useState(""); // Để hiện lỗi nếu có
  const [loading, setLoading] = useState(false); // Để hiện trạng thái đang tải

  // 2. Hàm xử lý khi người dùng nhập liệu
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // 3. Hàm xử lý khi bấm nút ĐĂNG KÝ
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    // Kiểm tra mật khẩu nhập lại có khớp không
    if (formData.password !== formData.confirmPassword) {
      setError("Mật khẩu nhập lại không trùng khớp!");
      return;
    }

    setLoading(true);

    try {
      // Gọi API Backend Spring Boot (Cổng 8080)
      const res = await fetch("http://localhost:8080/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: formData.fullName,
          dob: formData.dob,
          phone: formData.phone,
          email: formData.email, // Backend cho phép null, nhưng gửi rỗng vẫn ok
          password: formData.password
          // Không gửi confirmPassword lên server
        }),
      });

      if (res.ok) {
        alert("Đăng ký thành công! Vui lòng đăng nhập.");
        router.push("/login"); // Chuyển sang trang login
      } else {
        const data = await res.json();
        setError(data.message || "Đăng ký thất bại. Số điện thoại hoặc Email có thể đã tồn tại.");
      }
    } catch (err) {
      setError("Lỗi kết nối đến Server. Hãy kiểm tra lại Backend.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4 py-12">
      <div className="w-full max-w-2xl rounded-2xl bg-white p-10 shadow-lg">
        {/* 1. Logo VietTravell */}
        <div className="mb-8 flex flex-col items-center">
          <Link href="/" className="flex items-center gap-2 text-3xl font-bold text-blue-600">
            <div className="flex items-center justify-center rounded bg-blue-600 p-1.5 text-white">
              <Monitor size={28} />
            </div>
            VietTravell
          </Link>
          <h1 className="mt-8 text-2xl font-bold text-blue-600 self-start">ĐĂNG KÝ</h1>
          
          {/* Hiển thị lỗi nếu có */}
          {error && (
            <div className="mt-4 w-full bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative">
              <span className="block sm:inline">{error}</span>
            </div>
          )}
        </div>

        {/* Form đã được gắn sự kiện onSubmit */}
        <form className="space-y-8" onSubmit={handleSubmit}>
          
          {/* 2. Thông tin cá nhân */}
          <div>
            <h2 className="mb-4 text-lg font-bold text-gray-800">Thông tin cá nhân</h2>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-bold text-gray-700">Họ và tên <span className="text-red-500">*</span></label>
                <input 
                  type="text" 
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  required
                  placeholder="Nhập họ và tên" 
                  className="w-full rounded-lg border border-gray-300 px-4 py-2.5 focus:border-blue-600 focus:outline-none" 
                />
              </div>
              <div>
                <label className="mb-2 block text-sm font-bold text-gray-700">Ngày sinh</label>
                <input 
                  type="date" // Đổi thành date để chọn lịch cho tiện
                  name="dob"
                  value={formData.dob}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-gray-300 px-4 py-2.5 focus:border-blue-600 focus:outline-none" 
                />
              </div>
              <div>
                <label className="mb-2 block text-sm font-bold text-gray-700">Số điện thoại <span className="text-red-500">*</span></label>
                <input 
                  type="tel" 
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  placeholder="0908134120" 
                  className="w-full rounded-lg border border-gray-300 px-4 py-2.5 focus:border-blue-600 focus:outline-none" 
                />
              </div>
              <div>
                <label className="mb-2 block text-sm font-bold text-gray-700 text-nowrap">Email <span className="text-xs font-normal text-gray-400">( Không bắt buộc )</span></label>
                <input 
                  type="email" 
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Xanh255@gmail.com" 
                  className="w-full rounded-lg border border-gray-300 px-4 py-2.5 focus:border-blue-600 focus:outline-none" 
                />
                <p className="mt-1 text-[10px] text-green-600">Hóa đơn VAT khi mua hàng sẽ được gửi qua email này</p>
              </div>
            </div>
          </div>

          {/* 3. Tạo mật khẩu */}
          <div>
            <h2 className="mb-4 text-lg font-bold text-gray-800">Tạo mật khẩu</h2>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-bold text-gray-700">Mật khẩu <span className="text-red-500">*</span></label>
                <input 
                  type="password" 
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  placeholder="Nhập mật khẩu của bạn" 
                  className="w-full rounded-lg border border-gray-300 px-4 py-2.5 focus:border-blue-600 focus:outline-none" 
                />
                <p className="mt-1 text-[10px] text-green-600">Nhập mật khẩu tối thiểu 6 ký tự</p>
              </div>
              <div>
                <label className="mb-2 block text-sm font-bold text-gray-700">Nhập lại mật khẩu <span className="text-red-500">*</span></label>
                <input 
                  type="password" 
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  required
                  placeholder="Nhập lại mật khẩu của bạn" 
                  className="w-full rounded-lg border border-gray-300 px-4 py-2.5 focus:border-blue-600 focus:outline-none" 
                />
              </div>
            </div>
          </div>

          {/* 4. Điều khoản */}
          <div className="flex items-center gap-3">
            <input 
              type="checkbox" 
              required // Bắt buộc phải tích mới cho đăng ký
              className="h-5 w-5 rounded border-gray-300 accent-blue-600" 
            />
            <p className="text-sm text-gray-700">
              Tôi đồng ý với <span className="text-blue-600 font-medium cursor-pointer">điều khoản sử dụng</span> và <span className="text-blue-600 font-medium cursor-pointer">chính sách bảo mật</span> của VietTravell
            </p>
          </div>

          {/* 5. Social Login (Giữ nguyên giao diện, chưa xử lý logic) */}
          <div className="space-y-4 pt-4">
            <p className="text-center text-sm text-gray-500">Đăng ký bằng tài khoản mạng xã hội</p>
            <div className="grid grid-cols-2 gap-4">
              <button type="button" className="flex items-center justify-center gap-2 rounded-lg border border-gray-300 py-2.5 hover:bg-gray-50">
                <img src="https://www.svgrepo.com/show/475656/google-color.svg" className="h-5 w-5" alt="Google" />
                <span className="font-medium text-gray-700">Google</span>
              </button>
              <button type="button" className="flex items-center justify-center gap-2 rounded-lg border border-gray-300 py-2.5 hover:bg-gray-50">
                <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/9/9f/Zalo_logo_2024.svg/1200px-Zalo_logo_2024.svg.png" className="h-5 w-5" alt="Zalo" />
                <span className="font-medium text-blue-600">Zalo</span>
              </button>
            </div>
          </div>

          {/* 6. Action Buttons */}
          <div className="flex items-center justify-between pt-6">
            <button 
              type="submit" 
              disabled={loading} // Khóa nút khi đang tải
              className={`w-64 rounded-lg bg-blue-600 py-3 text-lg font-bold text-white hover:bg-blue-700 transition-colors ${loading ? 'opacity-70 cursor-not-allowed' : ''}`}
            >
              {loading ? "ĐANG XỬ LÝ..." : "ĐĂNG KÝ"}
            </button>
            <Link href="/login" className="text-gray-500 hover:text-blue-600 font-medium">
              Quay lại
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}