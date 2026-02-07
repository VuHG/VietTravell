"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";

interface PaginationProps {
  currentPage: number;   // Trang hiện tại (0-index)
  totalPages: number;    // Tổng số trang
  onPageChange: (page: number) => void; // Hàm xử lý khi bấm
}

export default function Pagination({ currentPage, totalPages, onPageChange }: PaginationProps) {
  if (totalPages <= 1) return null; // Nếu chỉ có 1 trang thì ẩn đi

  return (
    <div className="flex justify-center items-center gap-2 mt-8 mb-12">
      {/* Nút lùi */}
      <button
        onClick={() => onPageChange(Math.max(0, currentPage - 1))}
        disabled={currentPage === 0}
        className="p-2 rounded-lg border hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <ChevronLeft size={20} />
      </button>

      {/* Số trang */}
      <span className="px-4 py-2 text-sm font-medium text-gray-700">
        Trang {currentPage + 1} / {totalPages}
      </span>

      {/* Nút tiến */}
      <button
        onClick={() => onPageChange(Math.min(totalPages - 1, currentPage + 1))}
        disabled={currentPage >= totalPages - 1}
        className="p-2 rounded-lg border hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <ChevronRight size={20} />
      </button>
    </div>
  );
}