"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Tour } from "@/types/tour";
import TourCard from "@/components/TourCard";
import { Heart } from "lucide-react";

export default function FavoritesPage() {
  const router = useRouter();
  const [tours, setTours] = useState<Tour[]>([]); // Lưu danh sách tour yêu thích
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // 1. Lấy user từ LocalStorage
    const storedUser = localStorage.getItem("currentUser");
    
    if (!storedUser) {
      alert("Vui lòng đăng nhập để xem danh sách yêu thích!");
      router.push("/login");
      return;
    }

    const user = JSON.parse(storedUser);

    // 2. Gọi API lấy danh sách tour đã thích của user này
    const fetchFavorites = async () => {
      try {
        const res = await fetch(`http://localhost:8080/api/favorites/user/${user.id}`);
        if (res.ok) {
          const data = await res.json();
          setTours(data);
        }
      } catch (error) {
        console.error("Lỗi tải danh sách yêu thích:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchFavorites();
  }, []);

  // --- GIAO DIỆN ---
  
  if (loading) {
    return <div className="text-center py-20 text-gray-500">Đang tải danh sách yêu thích...</div>;
  }

  return (
    <div className="container mx-auto px-4 py-10 min-h-screen">
      {/* Tiêu đề trang */}
      <div className="flex items-center gap-3 mb-8 border-b pb-4">
        <div className="p-3 bg-red-100 rounded-full text-red-500">
          <Heart size={28} fill="currentColor" />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Tour Yêu Thích Của Tôi</h1>
          <p className="text-gray-500">Bạn đã lưu {tours.length} địa điểm hấp dẫn</p>
        </div>
      </div>

      {/* Danh sách Tour */}
      {tours.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {tours.map((tour) => (
            // Tái sử dụng TourCard -> Nó sẽ tự động hiện tim đỏ vì logic bên trong TourCard đã làm rồi
            <div key={tour.id} className="h-full">
              <TourCard tour={tour} />
            </div>
          ))}
        </div>
      ) : (
        // Nếu chưa thích tour nào
        <div className="text-center py-20 bg-gray-50 rounded-2xl border border-dashed border-gray-300">
          <h3 className="text-xl font-bold text-gray-600 mb-2">Danh sách trống trơn!</h3>
          <p className="text-gray-500 mb-6">Hãy khám phá thêm các tour du lịch hấp dẫn và thả tim nhé.</p>
          <Link 
            href="/" 
            className="px-6 py-3 bg-blue-600 text-white rounded-lg font-bold hover:bg-blue-700 transition-colors"
          >
            Khám phá ngay
          </Link>
        </div>
      )}
    </div>
  );
}