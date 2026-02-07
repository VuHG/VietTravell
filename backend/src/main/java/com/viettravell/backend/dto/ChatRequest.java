package com.viettravell.backend.dto;

import lombok.Data;

@Data // Lombok tự sinh Getter/Setter
public class ChatRequest {
    private String message; // Câu hỏi của khách hàng (VD: "Có tour đi Đà Nẵng không?")
}