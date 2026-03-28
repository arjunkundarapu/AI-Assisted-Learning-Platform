package com.aalp.controller;

import com.aalp.dto.ChatRequest;
import com.aalp.dto.ChatResponse;
import com.aalp.service.GeminiService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*")
public class ChatController {
    
    @Autowired
    private GeminiService geminiService;
    
    @PostMapping("/chat")
    public ResponseEntity<ChatResponse> chat(@RequestBody ChatRequest chatRequest) {
        try {
            if (chatRequest.getMessage() == null || chatRequest.getMessage().trim().isEmpty()) {
                return ResponseEntity.badRequest().body(
                    new ChatResponse("Please provide a message", false)
                );
            }
            
            String aiResponse = geminiService.getGeminiResponse(chatRequest.getMessage());
            
            return ResponseEntity.ok(new ChatResponse(aiResponse, true));
        } catch (Exception e) {
            return ResponseEntity.internalServerError().body(
                new ChatResponse("Error: " + e.getMessage(), false)
            );
        }
    }
}
