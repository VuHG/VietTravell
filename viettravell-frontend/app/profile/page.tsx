"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function ProfilePage() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    // Lấy dữ liệu từ LocalStorage
    const storedUser = localStorage.getItem("currentUser");
    
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    } else {
      // Nếu chưa đăng nhập mà cố vào trang này -> Đá về trang login
      router.push("/login");
    }
  }, []);

  if (!user) return <div className="text-center py-20">Đang tải thông tin...</div>;

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-sm overflow-hidden">
        
        {/* Phần đầu trang (Cover) */}
        <div className="h-32 bg-blue-600 relative">
          <div className="absolute -bottom-10 left-8">
            <div className="w-24 h-24 bg-white rounded-full p-1 shadow-md">
               <div className="w-full h-full bg-blue-100 rounded-full flex items-center justify-center text-3xl font-bold text-blue-600">
                  {user.fullName.charAt(0)}
               </div>
            </div>
          </div>
        </div>

        {/* Thông tin chi tiết */}
        <div className="pt-14 pb-8 px-8">
          <h1 className="text-2xl font-bold text-gray-800">{user.fullName}</h1>
          <p className="text-gray-500">{user.roleId === 1 ? "Quản trị viên (Admin)" : "Khách hàng thân thiết"}</p>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Box thông tin */}
            <div className="p-4 bg-gray-50 rounded-xl border border-gray-100">
              <span className="block text-xs text-gray-400 uppercase font-bold mb-1">Số điện thoại</span>
              <span className="text-lg font-medium text-gray-800">{user.phone}</span>
            </div>

            <div className="p-4 bg-gray-50 rounded-xl border border-gray-100">
              <span className="block text-xs text-gray-400 uppercase font-bold mb-1">Email</span>
              <span className="text-lg font-medium text-gray-800">{user.email || "Chưa cập nhật"}</span>
            </div>

            <div className="p-4 bg-gray-50 rounded-xl border border-gray-100">
               <span className="block text-xs text-gray-400 uppercase font-bold mb-1">Ngày sinh</span>
               <span className="text-lg font-medium text-gray-800">{user.dob || "Chưa cập nhật"}</span>
            </div>

            <div className="p-4 bg-gray-50 rounded-xl border border-gray-100">
               <span className="block text-xs text-gray-400 uppercase font-bold mb-1">Mã thành viên</span>
               <span className="text-lg font-medium text-gray-800">#{user.id}</span>
            </div>
          </div>

          <div className="mt-8 flex gap-4">
             <Link href="/" className="px-6 py-2 bg-gray-200 text-gray-700 rounded-lg font-medium hover:bg-gray-300">
                Quay về trang chủ
             </Link>
             <button className="px-6 py-2 border border-blue-600 text-blue-600 rounded-lg font-medium hover:bg-blue-50">
                Chỉnh sửa thông tin
             </button>
          </div>
        </div>
      </div>
    </div>
  );
}