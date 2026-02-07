"use client";

import { useState, useEffect } from "react";
import { Filter } from "lucide-react";
import { Tour, Location, TourType } from "@/types/tour";

interface FilterBarProps {
  // 1. Hàm trả kết quả về (Optional - không bắt buộc)
  onSearch?: (tours: Tour[]) => void;
  
  // 2. ID danh mục (Optional) - Để biết đang lọc ở trang nào (VD: 1 = Trong nước)
  categoryId?: number;
}

export default function FilterBar({ onSearch = () => {}, categoryId }: FilterBarProps) {
  
  // --- STATE DỮ LIỆU DANH SÁCH (Lấy từ API) ---
  const [locations, setLocations] = useState<Location[]>([]);
  const [types, setTypes] = useState<TourType[]>([]);

  // --- STATE LỰA CHỌN CỦA NGƯỜI DÙNG ---
  const [selectedLocation, setSelectedLocation] = useState("");
  const [selectedType, setSelectedType] = useState("");
  const [departure, setDeparture] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [duration, setDuration] = useState("");

  const [loading, setLoading] = useState(false);

  // 1. Tải danh sách Địa điểm & Loại hình khi mới vào trang
  useEffect(() => {
    // Lấy Locations
    fetch("http://localhost:8080/api/meta/locations")
      .then((res) => res.json())
      .then((data) => setLocations(data))
      .catch((err) => console.error("Lỗi tải locations:", err));

    // Lấy TourTypes
    fetch("http://localhost:8080/api/meta/types")
      .then((res) => res.json())
      .then((data) => setTypes(data))
      .catch((err) => console.error("Lỗi tải types:", err));
  }, []);

  // 2. Xử lý khi bấm nút "ÁP DỤNG"
  const handleFilter = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();

      // --- QUAN TRỌNG: Gửi kèm ID Danh mục (nếu có) ---
      // Giúp lọc đúng tour Trong nước hoặc Nước ngoài
      if (categoryId) params.append("categoryId", categoryId.toString());

      // Gửi các điều kiện lọc khác
      if (selectedLocation) params.append("locationId", selectedLocation);
      if (selectedType) params.append("typeId", selectedType);
      if (departure) params.append("departure", departure);
      if (maxPrice) params.append("maxPrice", maxPrice);
      if (duration) params.append("duration", duration);

      // Gọi API Backend
      const res = await fetch(`http://localhost:8080/api/tours/search?${params.toString()}`);
      
      if (res.ok) {
        const data = await res.json();
        onSearch(data); // Trả kết quả về cho trang cha hiển thị
      } else {
        console.error("Lỗi API tìm kiếm");
      }
    } catch (error) {
      console.error("Lỗi kết nối:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm md:flex-row mb-8">
      {/* Tiêu đề */}
      <div className="flex items-center gap-2 bg-gray-100 px-6 py-4 md:w-1/4">
        <Filter className="text-blue-600" size={20} />
        <span className="font-bold text-gray-800">Bộ lọc Tour</span>
      </div>

      {/* Các ô chọn */}
      <div className="flex flex-1 flex-wrap items-center gap-3 p-4 md:flex-nowrap">
        
        {/* 1. ĐIỂM ĐẾN (Dữ liệu động) */}
        <select 
          className="w-full rounded border border-gray-300 p-2 text-sm focus:border-blue-500 outline-none md:w-auto"
          value={selectedLocation}
          onChange={(e) => setSelectedLocation(e.target.value)}
        >
          <option value="">Tất cả điểm đến</option>
          {locations.map((loc) => (
            <option key={loc.id} value={loc.id}>{loc.name}</option>
          ))}
        </select>

        {/* 2. ĐIỂM KHỞI HÀNH */}
        <select 
          className="w-full rounded border border-gray-300 p-2 text-sm focus:border-blue-500 outline-none md:w-auto"
          value={departure}
          onChange={(e) => setDeparture(e.target.value)}
        >
          <option value="">Nơi khởi hành</option>
          <option value="Hà Nội">Hà Nội</option>
          <option value="Hồ Chí Minh">TP. HCM</option>
          <option value="Đà Nẵng">Đà Nẵng</option>
        </select>

        {/* 3. NGÂN SÁCH */}
        <select 
          className="w-full rounded border border-gray-300 p-2 text-sm focus:border-blue-500 outline-none md:w-auto"
          value={maxPrice}
          onChange={(e) => setMaxPrice(e.target.value)}
        >
          <option value="">Mọi mức giá</option>
          <option value="5000000">Dưới 5 triệu</option>
          <option value="10000000">Dưới 10 triệu</option>
          <option value="20000000">Dưới 20 triệu</option>
          <option value="50000000">Dưới 50 triệu</option>
        </select>

        {/* 4. THỜI GIAN */}
        <select 
          className="w-full rounded border border-gray-300 p-2 text-sm focus:border-blue-500 outline-none md:w-auto"
          value={duration}
          onChange={(e) => setDuration(e.target.value)}
        >
          <option value="">Mọi thời lượng</option>
          <option value="2 ngày">Khoảng 2 ngày</option>
          <option value="3 ngày">Khoảng 3 ngày</option>
          <option value="4 ngày">Khoảng 4 ngày</option>
          <option value="5 ngày">Khoảng 5 ngày</option>
        </select>

        {/* 5. LOẠI HÌNH (Dữ liệu động) */}
        <select 
          className="w-full rounded border border-gray-300 p-2 text-sm focus:border-blue-500 outline-none md:w-auto"
          value={selectedType}
          onChange={(e) => setSelectedType(e.target.value)}
        >
          <option value="">Tất cả loại hình</option>
          {types.map((t) => (
            <option key={t.id} value={t.id}>{t.name}</option>
          ))}
        </select>

        {/* NÚT ÁP DỤNG */}
        <button 
          onClick={handleFilter}
          disabled={loading}
          className="w-full rounded bg-blue-600 px-6 py-2 text-sm font-bold text-white transition-colors hover:bg-blue-700 md:w-auto disabled:bg-gray-400 min-w-[100px]"
        >
          {loading ? "..." : "Áp dụng"}
        </button>
      </div>
    </div>
  );
}