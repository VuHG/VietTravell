// types/tour.ts

export interface Location {
  id: number;
  name: string;
  image?: string;
}

export interface TourType {
  id: number;
  name: string;
}

export interface TourSchedule {
  id: number;
  dayNumber: number;
  title: string;
  description: string;
}

export interface TourImage {
  id: number;
  imageUrl: string;
}

export interface Tour {
  id: number;
  title: string;
  image: string;
  location: Location;
  tourType: TourType;
  price: number;
  duration: string;
  departure: string;
  transport: string;
  schedules?: TourSchedule[]; 
  galleryImages?: TourImage[];
  salePrice?: number;
  
  // 👉 THÊM DÒNG NÀY ĐỂ PHÂN BIỆT TRONG NƯỚC / NƯỚC NGOÀI
  categoryId?: number; // 1: Trong nước, 2: Nước ngoài, 3: Combo...
  
  discountValue?: number;
  discountType?: string;
}