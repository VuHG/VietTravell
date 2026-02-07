"use client";

import { useEffect, useState } from "react";
import { Tour } from "@/types/tour";
import TourCard from "./TourCard"; // Tận dụng lại cái Card đẹp có sẵn

export default function BotTourCard({ tourId }: { tourId: string }) {
  const [tour, setTour] = useState<Tour | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Gọi API lấy chi tiết tour theo ID
    fetch(`http://localhost:8080/api/tours/${tourId}`)
      .then((res) => res.json())
      .then((data) => setTour(data))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, [tourId]);

  if (loading) return <div className="text-xs text-gray-400 animate-pulse">Đang tải thông tin tour...</div>;
  if (!tour) return null;

  // Render lại TourCard nhưng thu nhỏ một chút cho vừa khung chat
  return (
    <div className="mt-2 w-64 transform scale-95 origin-top-left">
      <TourCard tour={tour} />
    </div>
  );
}