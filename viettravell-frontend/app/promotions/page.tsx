"use client";

import { useEffect, useState } from "react";
import { Tour } from "@/types/tour";
import TourCard from "@/components/TourCard";
import { Percent, Ticket } from "lucide-react";

export default function PromotionsPage() {
  const [tours, setTours] = useState<Tour[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPromoTours = async () => {
      try {
        setLoading(true);
        // Gọi API lọc tour khuyến mãi
        const res = await fetch("http://localhost:8080/api/tours/promotions");
        if (res.ok) {
          const data = await res.json();
          setTours(data);
        }
      } catch (error) {
        console.error("Lỗi tải trang khuyến mãi:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchPromoTours();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      
      {/* --- PHẦN HEADER BANNER --- */}
      <div className="bg-gradient-to-r from-orange-500 to-red-600 py-16 text-white text-center shadow-lg relative overflow-hidden">
        {/* Trang trí nền */}
        <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="inline-block bg-white/20 p-4 rounded-full mb-4 animate-bounce">
            <Percent size={48} className="text-yellow-300" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 uppercase tracking-wide">
            Săn Deal Giá Sốc
          </h1>
          <p className="text-xl opacity-90 max-w-2xl mx-auto">
            Cập nhật liên tục các tour du lịch giảm giá tốt nhất. Số lượng có hạn, đặt ngay hôm nay!
          </p>
        </div>
      </div>

      {/* --- DANH SÁCH TOUR --- */}
      <div className="container mx-auto px-4 -mt-10 relative z-20">
        {loading ? (
          <div className="text-center py-20 bg-white rounded-2xl shadow-sm">
            <div className="animate-spin inline-block w-8 h-8 border-4 border-orange-500 border-t-transparent rounded-full mb-2"></div>
            <p className="text-gray-500">Đang tìm kiếm deal hot...</p>
          </div>
        ) : (
          <>
            {tours.length > 0 ? (
              <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
                {tours.map((tour) => (
                  <TourCard key={tour.id} tour={tour} />
                ))}
              </div>
            ) : (
              // Giao diện khi không có tour nào giảm giá
              <div className="flex flex-col items-center justify-center py-20 bg-white rounded-2xl shadow-sm text-center px-4">
                <Ticket size={64} className="text-gray-300 mb-4" />
                <h3 className="text-2xl font-bold text-gray-700 mb-2">Chưa có khuyến mãi nào</h3>
                <p className="text-gray-500 mb-6">Hiện tại chưa có chương trình giảm giá. Vui lòng quay lại sau nhé!</p>
                <a 
                  href="/" 
                  className="px-6 py-3 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Xem tất cả tour
                </a>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}