"use client";

import { useEffect, useState } from "react";
import { Tour } from "@/types/tour";
import TourCard from "@/components/TourCard";
import FilterBar from "@/components/FilterBar";
import Pagination from "@/components/Pagination"; // <--- Import component mới
import { RefreshCcw } from "lucide-react";

export default function Home() {
  const [tours, setTours] = useState<Tour[]>([]);
  const [loading, setLoading] = useState(true);
  
  // --- STATE CHO PHÂN TRANG ---
  const [page, setPage] = useState(0);        // Trang hiện tại (bắt đầu từ 0)
  const [totalPages, setTotalPages] = useState(0); // Tổng số trang nhận từ API
  const [isFiltering, setIsFiltering] = useState(false); // Để biết đang lọc hay đang xem tất cả

  // 1. Hàm fetch tour theo trang
  const fetchAllTours = async (pageNumber: number = 0) => {
    setLoading(true);
    setIsFiltering(false); // Reset trạng thái lọc
    try {
      // Gọi API phân trang: page=số trang, size=12
      const response = await fetch(`http://localhost:8080/api/tours?page=${pageNumber}&size=12`);
      
      if (!response.ok) throw new Error("Lỗi kết nối Backend");
      
      const data = await response.json();
      
      // Spring Boot trả về JSON dạng: { content: [...], totalPages: 5, ... }
      // Nếu API trả về mảng trực tiếp (trường hợp backend chưa sửa xong) thì fallback về data
      if (data.content) {
        setTours(data.content);
        setTotalPages(data.totalPages);
        setPage(pageNumber);
      } else {
        // Dự phòng nếu backend chưa có phân trang
        setTours(data); 
        setTotalPages(1);
      }

    } catch (error) {
      console.error("Lỗi fetch tours:", error);
    } finally {
      setLoading(false);
    }
  };

  // 2. Gọi fetch lần đầu tiên khi vào trang
  useEffect(() => {
    fetchAllTours(0); // Tải trang 0 đầu tiên
  }, []);

  // 3. Xử lý khi bấm chuyển trang
  const handlePageChange = (newPage: number) => {
    fetchAllTours(newPage);
    // Cuộn nhẹ lên đầu danh sách tour cho trải nghiệm tốt hơn
    const listElement = document.getElementById("tour-list-section");
    if (listElement) {
      listElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  // 4. Hàm nhận kết quả từ FilterBar
  const handleFilterResult = (filteredTours: Tour[]) => {
    setTours(filteredTours);
    setIsFiltering(true); // Đánh dấu là đang lọc (để ẩn phân trang nếu cần)
    setTotalPages(1);     // Khi lọc client-side thì tạm coi là 1 trang
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      
      {/* === HERO BANNER === */}
      <div className="relative h-[400px] bg-[url('https://images.unsplash.com/photo-1508672019048-805c27617bc7?q=80&w=1920&auto=format&fit=crop')] bg-cover bg-center flex items-center justify-center">
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="relative z-10 text-center text-white p-4">
          <h1 className="text-4xl md:text-6xl font-bold mb-4 uppercase drop-shadow-lg">VietTravell</h1>
          <p className="text-xl md:text-2xl font-light opacity-90">Khám phá vẻ đẹp bất tận</p>
        </div>
      </div>

      <div className="container mx-auto px-4 -mt-16 relative z-20">
        
        {/* === FILTER BAR === */}
        <FilterBar onSearch={handleFilterResult} />

        {/* Thêm ID để scroll tới khi chuyển trang */}
        <div id="tour-list-section" className="mt-10 mb-6 flex items-end justify-between border-b pb-4">
          <div>
            <h2 className="text-2xl font-bold text-gray-800 uppercase">Tour Nổi Bật</h2>
            <p className="text-sm text-gray-500">
              {isFiltering ? "Kết quả tìm kiếm: " : "Đang hiển thị trang " + (page + 1) + ": "}
              <span className="font-bold text-blue-600">{tours.length}</span> tour
            </p>
          </div>
          
          {/* Nút Reset */}
          <button 
            onClick={() => fetchAllTours(0)}
            className="flex items-center gap-1 text-sm text-gray-500 hover:text-blue-600 transition-colors"
          >
            <RefreshCcw size={16} /> Làm mới
          </button>
        </div>

        {loading ? (
          <div className="text-center py-20">
            <div className="animate-spin inline-block w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full mb-2"></div>
            <p className="text-gray-400">Đang tải dữ liệu...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            {tours && tours.length > 0 ? (
              tours
                .filter(item => item && item.id)
                .map((tour) => (
                  <TourCard key={tour.id} tour={tour} />
                ))
            ) : (
              <div className="col-span-full text-center py-16 bg-white rounded-xl shadow-sm border border-dashed border-gray-300">
                <p className="text-gray-500 text-lg mb-4">Không tìm thấy tour nào phù hợp.</p>
                <button 
                  onClick={() => fetchAllTours(0)}
                  className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Xem tất cả Tour
                </button>
              </div>
            )}
          </div>
        )}

        {/* === PHÂN TRANG (CHỈ HIỆN KHI KHÔNG LỌC) === */}
        {!isFiltering && !loading && (
          <Pagination 
            currentPage={page} 
            totalPages={totalPages} 
            onPageChange={handlePageChange} 
          />
        )}
      </div>
    </div>
  );
}