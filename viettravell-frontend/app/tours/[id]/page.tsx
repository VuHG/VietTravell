"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Tour } from "@/types/tour"; 
import Itinerary from "@/components/Itinerary";
import BookingSidebar from "@/components/BookingSidebar";

export default function TourDetailPage() {
  const params = useParams();
  const id = params?.id;

  const [tour, setTour] = useState<Tour | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // 1. State mới: Lưu đường link của bức ảnh đang được chọn để phóng to
  const [selectedImage, setSelectedImage] = useState<string>("");

  useEffect(() => {
    const fetchTourDetail = async () => {
      if (!id) return;

      try {
        setLoading(true);
        const response = await fetch(`http://localhost:8080/api/tours/${id}`);
        
        if (!response.ok) {
          throw new Error("Không tìm thấy thông tin tour này trong hệ thống.");
        }

        const data: Tour = await response.json();
        setTour(data);
        
        // 2. Mặc định chọn ảnh bìa (image) làm ảnh phóng to đầu tiên
        if (data.image) {
          setSelectedImage(data.image);
        }

      } catch (err: any) {
        console.error("Lỗi fetch chi tiết tour:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchTourDetail();
  }, [id]);

  if (loading) return <div className="text-center py-20 animate-pulse">Đang tải chi tiết tour VietTravell...</div>;
  
  if (error || !tour) return (
    <div className="text-center py-20">
      <h2 className="text-2xl font-bold text-red-500">Rất tiếc!</h2>
      <p className="text-gray-600">{error || "Tour này không tồn tại hoặc đã bị xóa."}</p>
      <a href="/" className="mt-4 inline-block text-blue-600 underline">Quay lại trang chủ</a>
    </div>
  );

  return (
    <div className="container mx-auto px-4 py-12">
      {/* Tiêu đề */}
      <h1 className="text-3xl font-bold mb-8 text-gray-800 leading-tight">
        {tour.title}
      </h1> 

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        
        {/* === CỘT TRÁI: ẢNH + LỊCH TRÌNH === */}
        <div className="lg:col-span-2">
          
          {/* 3. KHU VỰC THƯ VIỆN ẢNH (GALLERY) - MỚI THÊM */}
          <div className="mb-10">
            {/* Ảnh Phóng To (Big Image) */}
            <div className="h-[400px] w-full rounded-2xl overflow-hidden mb-4 shadow-lg bg-gray-100">
              <img 
                src={selectedImage || tour.image} 
                alt="Tour Main" 
                className="w-full h-full object-cover transition-all duration-500" 
              />
            </div>

            {/* Danh sách ảnh nhỏ (Thumbnails) */}
            {/* Chỉ hiện nếu có ảnh gallery */}
            <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
              
              {/* Ảnh bìa gốc (Luôn hiển thị đầu tiên) */}
              <img 
                src={tour.image} 
                onClick={() => setSelectedImage(tour.image)}
                className={`w-24 h-24 object-cover rounded-xl cursor-pointer border-2 transition-all hover:opacity-100 
                  ${selectedImage === tour.image ? 'border-blue-600 opacity-100' : 'border-transparent opacity-70'}`}
                alt="Ảnh bìa"
              />
              
              {/* Các ảnh chi tiết lấy từ bảng tour_images */}
              {tour.galleryImages?.map((img) => (
                <img 
                  key={img.id}
                  src={img.imageUrl}
                  onClick={() => setSelectedImage(img.imageUrl)}
                  className={`w-24 h-24 object-cover rounded-xl cursor-pointer border-2 transition-all hover:opacity-100 
                    ${selectedImage === img.imageUrl ? 'border-blue-600 opacity-100' : 'border-transparent opacity-70'}`}
                  alt="Ảnh chi tiết"
                />
              ))}
            </div>
          </div>
          {/* KẾT THÚC KHU VỰC ẢNH */}

          {/* Lịch trình chi tiết */}
          <Itinerary tourData={tour} />
        </div>

        {/* === CỘT PHẢI: BOOKING SIDEBAR === */}
        <div>
          <BookingSidebar price={tour.price} tourId={tour.id} />
        </div>
      </div>
    </div>
  );
}