import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import ChatBot from "@/components/ChatBot"; // <--- Import
// Import 2 components vừa tạo
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "VietTravell - Đặt tour du lịch thông minh",
  description: "Dự án tốt nghiệp tích hợp AI Chatbot",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      {/* THÊM suppressHydrationWarning vào đây để fix lỗi do Extension trình duyệt */}
      <body className={inter.className} suppressHydrationWarning>
        <div className="flex min-h-screen flex-col">
          {/* Header luôn nằm trên cùng */}
          <Header />
          
          {/* Phần thân trang sẽ co giãn để đẩy Footer xuống đáy */}
          <main className="flex-1 bg-gray-50">
            {children}
          </main>
          
          {/* Footer luôn nằm dưới cùng */}
          <Footer />
        </div>
        <ChatBot /> {/* <--- Đặt nó ở đây, nó sẽ nổi lên trên tất cả */}
      </body>
    </html>
  );
}