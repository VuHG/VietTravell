package com.viettravell.backend.controller;

import com.viettravell.backend.dto.ChatRequest;
import com.viettravell.backend.service.ChatService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.Map;

@RestController
@RequestMapping("/api/chat")
@CrossOrigin(origins = "*") // Cho phép Next.js gọi vào
public class ChatController {

    @Autowired
    private ChatService chatService;

    // API: POST http://localhost:8080/api/chat/ask
    // Body: { "message": "Có tour đi Sapa không?" }
    @PostMapping("/ask")
    public Map<String, String> askBot(@RequestBody ChatRequest request) {
        String response = chatService.getBotResponse(request.getMessage());

        // Trả về JSON: { "reply": "Dạ có tour Sapa..." }
        return Map.of("reply", response);
    }
}