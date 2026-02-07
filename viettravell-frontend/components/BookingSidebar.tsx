"use client";

// 1. Khai báo Interface để định nghĩa kiểu dữ liệu truyền vào
interface BookingSidebarProps {
  price: number;
  tourId?: number; // Dùng để xử lý đặt tour sau này
}

export default function BookingSidebar({ price, tourId }: BookingSidebarProps) {
  return (
    <div className="sticky top-24 p-6 border border-gray-200 rounded-xl bg-white shadow-lg">
      <div className="mb-6">
        <span className="text-gray-600">Tổng tiền: </span>
        <span className="text-xl font-bold text-red-600">
          {/* 2. Tự động định dạng số thành tiền tệ Việt Nam (Vd: 14000000 -> 14.000.000) */}
          {price ? price.toLocaleString("vi-VN") : "0"} VNĐ
        </span>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-xs text-gray-500 mb-1">Chọn ngày khởi hành</label>
          <input 
            type="date" 
            className="w-full border border-gray-300 rounded p-2 text-sm" 
            defaultValue={new Date().toISOString().split('T')[0]} 
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs text-gray-500 mb-1">Người lớn</label>
            <select className="w-full border border-gray-300 rounded p-2 text-sm">
              <option value="1">1</option>
              <option value="2">2</option>
              <option value="3">3</option>
            </select>
          </div>
          <div>
            <label className="block text-xs text-gray-500 mb-1">Trẻ em</label>
            <select className="w-full border border-gray-300 rounded p-2 text-sm">
              <option value="0">0</option>
              <option value="1">1</option>
              <option value="2">2</option>
            </select>
          </div>
        </div>

        <button 
          className="w-full bg-red-500 text-white font-bold py-3 rounded-lg hover:bg-red-600 transition-colors uppercase mt-4"
          onClick={() => alert(`Đang xử lý đặt tour ID: ${tourId}`)}
        >
          Đặt ngay
        </button>
      </div>
    </div>
  );
}