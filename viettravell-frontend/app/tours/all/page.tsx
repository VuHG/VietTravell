"use client";

import { useEffect, useState } from "react";
import { Tour } from "@/types/tour";
import TourCard from "@/components/TourCard";
import FilterBar from "@/components/FilterBar"; // 1. Import
import { Plane, RefreshCcw } from "lucide-react";

export default function MixedToursPage() {
  const [tours, setTours] = useState<Tour[]>([]);
  const [loading, setLoading] = useState(true);

  // Tách hàm fetch ra để dùng lại khi Reset
  const fetchTours = () => {
    setLoading(true);
    fetch("http://localhost:8080/api/tours/category/3") // ID 3
      .then((res) => res.json())
      .then((data) => setTours(data))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchTours();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      
      {/* Banner */}
      <div className="bg-purple-600 py-12 text-white shadow-md">
        <div className="container mx-auto px-4 flex items-center gap-4">
          <div className="bg-white/20 p-3 rounded-full"><Plane size={40} /></div>
          <div>
            <h1 className="text-3xl font-bold uppercase">Tour Trong Và Ngoài Nước</h1>
            <p className="opacity-90">Những hành trình đặc biệt kết hợp</p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 mt-8">
        {/* 2. Gắn FilterBar */}
        <div className="mb-8">
            <FilterBar onSearch={setTours} categoryId={1}/>
        </div>

        {/* Nút Reset */}
        <div className="flex justify-end mb-4">
            <button onClick={fetchTours} className="flex items-center gap-2 text-sm text-gray-500 hover:text-purple-600">
                <RefreshCcw size={16}/> Xem lại danh sách gốc
            </button>
        </div>

        {loading ? (
          <div className="text-center py-20">Đang tải...</div>
        ) : (
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            {tours.length > 0 ? (
              tours.map((tour) => <TourCard key={tour.id} tour={tour} />)
            ) : (
              <p className="col-span-full text-center text-gray-500">Không tìm thấy tour nào.</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}