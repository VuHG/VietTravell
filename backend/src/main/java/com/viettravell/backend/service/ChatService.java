package com.viettravell.backend.service;

import com.viettravell.backend.entity.Tour;
import com.viettravell.backend.repository.TourRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.client.HttpClientErrorException;
import org.springframework.web.client.RestTemplate;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.HttpEntity;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors; // <-- Đã thêm import quan trọng này

@Service
public class ChatService {

    @Autowired
    private TourRepository tourRepository;

    public String getBotResponse(String userMessage) {
        // 1. Lấy dữ liệu tour từ Database
        List<Tour> tours = tourRepository.findAll();

        // Tạo chuỗi thông tin tour (Đã bỏ getCategory để tránh lỗi)
        String tourContext = tours.stream()
                .map(t -> String.format("- ID:%d | %s | Giá: %s | Điểm đến: %s",
                        t.getId(),
                        t.getTitle(),
                        t.getPrice(),
                        t.getLocation()))
                .collect(Collectors.joining("\n"));

        // 2. Kịch bản tư vấn bán hàng
        String prompt = String.format(
                "Bạn là nhân viên tư vấn của VietTravell. Dưới đây là danh sách tour:\n" +
                        "====================\n" +
                        "%s\n" +
                        "====================\n\n" +
                        "QUY TẮC TRẢ LỜI:\n" +
                        "1. Nếu khách chưa nói rõ nhu cầu (đi đâu, ngân sách), hãy hỏi thăm dò thân thiện.\n" +
                        "2. Chỉ gợi ý tối đa 3 tour phù hợp nhất.\n" +
                        "3. BẮT BUỘC chèn mã [TOUR:ID] ngay sau tên tour được gợi ý.\n" +
                        "   Ví dụ: 'Em mời anh tham khảo tour Đà Nẵng [TOUR:1] ạ.'\n" +
                        "4. Giọng điệu tự nhiên, ngắn gọn.\n\n" +
                        "Khách hỏi: \"%s\"",
                tourContext, userMessage
        );

        return callGeminiApi(prompt);
    }

    private String callGeminiApi(String prompt) {
        // === CẤU HÌNH CỨNG TẠI ĐÂY (KHÔNG LO SAI FILE PROPERTIES NỮA) ===

        // 1. Key của bạn (Mình lấy từ tin nhắn cũ)
        String myKey = "AIzaSyDF2sT97G7aZR1yp0uSTtvFhZB7cRhqU2M";

        // 2. URL chuẩn của bản 2.5 Flash (Bản này đang chạy được)
        String url = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=" + myKey;

        // ================================================================

        RestTemplate restTemplate = new RestTemplate();
        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);

        // Tạo Body JSON
        Map<String, Object> part = new HashMap<>();
        part.put("text", prompt);

        Map<String, Object> content = new HashMap<>();
        content.put("parts", new Object[]{part});

        Map<String, Object> requestBody = new HashMap<>();
        requestBody.put("contents", new Object[]{content});

        HttpEntity<Map<String, Object>> entity = new HttpEntity<>(requestBody, headers);

        try {
            Map<String, Object> response = restTemplate.postForObject(url, entity, Map.class);
            List<Map<String, Object>> candidates = (List<Map<String, Object>>) response.get("candidates");
            Map<String, Object> contentRes = (Map<String, Object>) candidates.get(0).get("content");
            List<Map<String, Object>> parts = (List<Map<String, Object>>) contentRes.get("parts");
            return (String) parts.get(0).get("text");
        } catch (HttpClientErrorException e) {
            // In lỗi chi tiết ra màn hình đen (Console) để dễ sửa
            System.err.println("❌ LỖI API GOOGLE: " + e.getResponseBodyAsString());
            return "Hệ thống đang bảo trì, vui lòng thử lại sau! (Mã lỗi: " + e.getStatusCode() + ")";
        } catch (Exception e) {
            e.printStackTrace();
            return "Hệ thống đang bận.";
        }
    }
}