"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Tour } from "@/types/tour";
import { MapPin, Clock, Calendar, Bus, Heart, Zap, Tag } from "lucide-react"; 

interface TourCardProps {
  tour: Tour;
}

export default function TourCard({ tour }: TourCardProps) {
  const [isLiked, setIsLiked] = useState(false);
  const [userId, setUserId] = useState<number | null>(null);

  // --- LOGIC TÍNH TOÁN KHUYẾN MÃI ---
  const isSale = tour.salePrice !== undefined && tour.salePrice !== null && tour.salePrice < tour.price;
  const discountPercent = isSale 
    ? Math.round(((tour.price - tour.salePrice!) / tour.price) * 100)
    : 0;
  
  const themeColor = isSale 
    ? "bg-orange-500 hover:bg-orange-600 border-orange-500"
    : "bg-blue-600 hover:bg-blue-700 border-blue-600";

  // --- LOGIC XÁC ĐỊNH LOẠI TOUR (MỚI) ---
  const getCategoryBadge = (catId?: number) => {
    if (catId === 1) return { text: "Trong Nước", color: "bg-emerald-500" };
    if (catId === 2) return { text: "Nước Ngoài", color: "bg-purple-600" };
    if (catId === 3) return { text: "Trong và ngoài nước", color: "bg-indigo-500" };
    return null; // Không hiện nếu không có ID
  };
  
  const categoryBadge = getCategoryBadge(tour.categoryId);

  // --- LOGIC CHECK TIM & USER (GIỮ NGUYÊN CỦA BẠN) ---
  useEffect(() => {
    if (!tour?.id) return;
    const storedUser = localStorage.getItem("currentUser");
    if (storedUser) {
      try {
        const user = JSON.parse(storedUser);
        setUserId(user.id);
        checkFavoriteStatus(user.id, tour.id);
      } catch (e) { console.error(e); }
    }
  }, [tour?.id]);

  const checkFavoriteStatus = async (uid: number, tid: number) => {
    try {
      const res = await fetch(`http://localhost:8080/api/favorites/check?userId=${uid}&tourId=${tid}`);
      if (res.ok) setIsLiked(await res.json());
    } catch (error) { console.error(error); }
  };

  const handleToggleHeart = async (e: React.MouseEvent) => {
    e.preventDefault(); 
    e.stopPropagation();
    if (!userId) { alert("Vui lòng đăng nhập để lưu tour yêu thích!"); return; }
    setIsLiked(!isLiked);
    try {
      const res = await fetch("http://localhost:8080/api/favorites/toggle", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, tourId: tour.id }),
      });
      if (res.ok) window.dispatchEvent(new Event("favUpdate"));
    } catch (error) { setIsLiked(!isLiked); }
  };

  if (!tour || !tour.id) return null;

  return (
    <Link href={`/tours/${tour.id}`} className="group block cursor-pointer h-full">
      <div className="border rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 bg-white h-full flex flex-col relative font-sans">
        
        {/* Badge Giảm giá (Góc Trái) */}
        {isSale && (
          <div className="absolute top-0 left-0 bg-red-600 text-white text-xs font-bold px-3 py-1.5 rounded-br-xl z-10 shadow-md animate-pulse">
            GIẢM {discountPercent}%
          </div>
        )}

        {/* 👉 Badge Danh mục (Góc Phải - MỚI THÊM) */}
        {categoryBadge && (
          <div className={`absolute top-0 right-0 ${categoryBadge.color} text-white text-xs font-bold px-3 py-1.5 rounded-bl-xl z-10 shadow-md uppercase tracking-wide`}>
            {categoryBadge.text}
          </div>
        )}

        {/* Hình ảnh */}
        <div className="relative h-56 w-full overflow-hidden">
          <img 
            src={tour.image || "https://via.placeholder.com/400x300?text=VietTravell"} 
            alt={tour.title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          />
        </div>

        {/* Thông tin chi tiết */}
        <div className="p-4 flex flex-col flex-grow">
          
          {/* 👉 TÊN TOUR (MỚI THÊM - IN ĐẬM TO RÕ) */}
          <h3 className="text-lg font-bold text-gray-900 leading-snug mb-3 line-clamp-2 min-h-[3.5rem] group-hover:text-blue-600 transition-colors">
            {tour.title}
          </h3>

          <div className="space-y-2 text-sm text-gray-700">
            {/* Địa điểm */}
            <div className="flex justify-between items-start">
              <div className="flex items-center gap-2 font-semibold min-w-[100px] text-gray-500">
                <MapPin size={16} /> <span>Địa điểm</span>
              </div>
              <span className="text-right font-medium truncate w-1/2 text-gray-900">
                {tour.location?.name || "Đang cập nhật"}
              </span>
            </div>

            {/* Loại hình */}
            <div className="flex justify-between items-start">
              <div className="flex items-center gap-2 font-semibold min-w-[100px] text-gray-500">
                <Tag size={16} /> <span>Loại hình</span>
              </div>
              <span className="text-right font-medium text-blue-600 truncate w-1/2">
                {tour.tourType?.name || "Chưa phân loại"}
              </span>
            </div>

            {/* Thời gian */}
            <div className="flex justify-between items-start">
              <div className="flex items-center gap-2 font-semibold min-w-[100px] text-gray-500">
                <Clock size={16} /> <span>Thời gian</span>
              </div>
              <span className="text-right font-medium text-gray-900">{tour.duration}</span>
            </div>

            {/* Khởi hành */}
            <div className="flex justify-between items-start">
              <div className="flex items-center gap-2 font-semibold min-w-[100px] text-gray-500">
                <Calendar size={16} /> <span>Khởi hành</span>
              </div>
              <span className="text-right font-medium text-gray-900">{tour.departure}</span>
            </div>

             {/* Phương tiện */}
             <div className="flex justify-between items-start">
              <div className="flex items-center gap-2 font-semibold min-w-[100px] text-gray-500">
                <Bus size={16} /> <span>Phương tiện</span>
              </div>
              <span className="text-right font-medium text-gray-900 truncate w-1/2">{tour.transport}</span>
            </div>
          </div>

          {/* Giá và Nút bấm */}
          <div className="mt-auto pt-4 border-t border-gray-100">
            <div className="flex flex-col items-end mb-3">
              {isSale ? (
                <>
                  <span className="text-sm text-gray-400 line-through font-medium">
                    {tour.price.toLocaleString('vi-VN')}đ
                  </span>
                  <span className="text-2xl font-bold text-red-600 leading-none">
                    {tour.salePrice?.toLocaleString('vi-VN')}đ
                  </span>
                </>
              ) : (
                <span className="text-2xl font-bold text-blue-800">
                  {tour.price.toLocaleString('vi-VN')}đ
                </span>
              )}
            </div>

            <div className="flex gap-2 h-11">
              <button className={`flex-1 ${themeColor} text-white font-bold rounded-lg transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 text-sm uppercase tracking-wide`}>
                {isSale && <Zap size={18} fill="white" />}
                Đặt ngay
              </button>
              
              <button 
                type="button"
                className={`w-12 rounded-lg flex items-center justify-center transition-all shadow-md border bg-white hover:bg-gray-50 ${isLiked ? "border-red-500" : "border-gray-200"}`}
                onClick={handleToggleHeart}
              >
                <Heart 
                  size={22} 
                  className={isLiked ? "text-red-500" : "text-gray-400"} 
                  fill={isLiked ? "currentColor" : "none"} 
                />
              </button>
            </div>
          </div>

        </div>
      </div>
    </Link>
  );
}