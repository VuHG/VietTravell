"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Tour } from "@/types/tour";
import TourCard from "@/components/TourCard";
import FilterBar from "@/components/FilterBar";
import { SearchX } from "lucide-react";

function SearchResultsContent() {
  const searchParams = useSearchParams();
  const keyword = searchParams.get("keyword"); // Lấy từ khóa từ URL
  
  const [tours, setTours] = useState<Tour[]>([]);
  const [loading, setLoading] = useState(true);

  // Gọi API tìm kiếm khi keyword thay đổi
  useEffect(() => {
    if (keyword) {
      setLoading(true);
      fetch(`http://localhost:8080/api/tours/search?keyword=${encodeURIComponent(keyword)}`)
        .then((res) => res.json())
        .then((data) => setTours(data))
        .catch((err) => console.error(err))
        .finally(() => setLoading(false));
    }
  }, [keyword]);

  return (
    <div className="min-h-screen bg-gray-50 pb-20 pt-8">
      <div className="container mx-auto px-4">
        
        {/* Tiêu đề kết quả */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-800">
            Kết quả tìm kiếm cho: <span className="text-blue-600">"{keyword}"</span>
          </h1>
          <p className="text-gray-500 mt-1">Tìm thấy {tours.length} tour phù hợp</p>
        </div>

        {/* Vẫn cho phép lọc thêm trong kết quả tìm kiếm */}
        <div className="mb-8">
           <FilterBar onSearch={setTours} />
        </div>

        {/* Hiển thị danh sách */}
        {loading ? (
          <div className="text-center py-20">
             <div className="animate-spin inline-block w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            {tours.length > 0 ? (
              tours.map((tour) => <TourCard key={tour.id} tour={tour} />)
            ) : (
              <div className="col-span-full text-center py-16 bg-white rounded-xl shadow-sm">
                <div className="inline-block p-4 bg-gray-100 rounded-full mb-4">
                    <SearchX size={40} className="text-gray-400"/>
                </div>
                <p className="text-gray-500 text-lg">Không tìm thấy tour nào với tên "{keyword}".</p>
                <p className="text-gray-400 text-sm mt-2">Hãy thử tìm từ khóa khác hoặc sử dụng bộ lọc.</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

// Bắt buộc phải bọc trong Suspense khi dùng useSearchParams trong Next.js App Router
export default function SearchPage() {
  return (
    <Suspense fallback={<div className="text-center py-20">Đang tải...</div>}>
      <SearchResultsContent />
    </Suspense>
  );
}