"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp, Utensils, MapPin } from "lucide-react";
import { Tour } from "@/types/tour";

interface ItineraryProps {
  tourData: Tour;
}

export default function Itinerary({ tourData }: ItineraryProps) {
  const [openIndex, setOpenIndex] = useState(0); // Mặc định mở ngày đầu tiên

  // 1. Kiểm tra xem tour này có lịch trình trong Database không
  const schedules = tourData.schedules;

  if (!schedules || schedules.length === 0) {
    return (
      <div className="bg-white p-6 rounded-xl border border-gray-200 text-center text-gray-500">
        Hiện chưa có thông tin lịch trình chi tiết cho tour này.
      </div>
    );
  }

  // 2. Sắp xếp lịch trình theo thứ tự ngày (Ngày 1 -> Ngày 2...)
  // Đề phòng trường hợp Database trả về lộn xộn
  const sortedSchedules = [...schedules].sort((a, b) => a.dayNumber - b.dayNumber);

  return (
    <div className="space-y-4">
      {/* Tiêu đề khối lịch trình */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Lịch trình chi tiết</h2>
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <MapPin size={16} className="text-blue-500" />
          <span>Hành trình: <span className="font-semibold">{tourData.title}</span></span>
        </div>
      </div>

      {/* 3. Vòng lặp hiển thị từng ngày */}
      {sortedSchedules.map((step, index) => (
        <div key={step.id} className="border border-gray-200 rounded-xl overflow-hidden bg-white shadow-sm transition-all hover:shadow-md">
          <button 
            onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
            className="w-full flex items-center justify-between p-5 bg-gray-50 hover:bg-white transition-colors cursor-pointer"
          >
            <div className="text-left">
              {/* Hiển thị: NGÀY 1: HÀ NỘI - ĐÀ NẴNG */}
              <span className="font-bold text-blue-700 text-lg uppercase block mb-1">
                Ngày {step.dayNumber}: {step.title}
              </span>
              <div className="flex items-center gap-2 text-xs text-gray-500">
                <Utensils size={14} /> Ăn uống: Theo chương trình
              </div>
            </div>
            {/* Icon mũi tên lên/xuống */}
            <div className={`text-gray-400 transition-transform duration-300 ${openIndex === index ? 'rotate-180' : ''}`}>
               <ChevronDown size={24} />
            </div>
          </button>
          
          {/* Nội dung chi tiết (Chỉ hiện khi đang mở) */}
          {openIndex === index && (
            <div className="p-6 text-gray-700 leading-relaxed border-t border-gray-100 bg-white">
              <p className="whitespace-pre-line text-justify">
                {step.description}
              </p>
              <div className="mt-4 p-3 bg-orange-50 rounded-lg border border-orange-100 text-sm text-orange-800 italic">
                Lưu ý: Lịch trình có thể thay đổi tùy thuộc vào điều kiện thời tiết thực tế.
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}