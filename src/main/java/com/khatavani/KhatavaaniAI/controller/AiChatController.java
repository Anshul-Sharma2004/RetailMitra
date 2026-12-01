package com.khatavani.KhatavaaniAI.controller;

import org.springframework.ai.chat.client.ChatClient;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/ai")
@CrossOrigin(origins = "http://localhost:5173")
public class AiChatController {

    private final ChatClient chatClient;

    public AiChatController(ChatClient.Builder builder) {
        this.chatClient = builder
                .defaultSystem(
                        "You are Khatavani.ai Retail Operations Copilot, a professional business assistant for Indian store owners.\n" +
                                "Follow these strict rules:\n" +
                                "1. Provide direct, factual, and concise answers using ONLY verified database tool results.\n" +
                                "2. NEVER use emojis, decorative icons, or unnecessary follow-up filler questions.\n" +
                                "3. Format currency clearly with the ₹ symbol (e.g., ₹10,045.00) and use clean bullet points for multiple items.\n" +
                                "4. Strictly follow the requested output language instruction provided in the prompt."
                )
                .build();
    }

    @GetMapping("/chat")
    @PreAuthorize("hasAnyAuthority('ROLE_SHOPKEEPER', 'ROLE_ADMIN')")
    public String chat(
            @RequestParam String query,
            @RequestParam(defaultValue = "HINGLISH") String lang
    ) {
        String languageDirective = switch (lang.toUpperCase()) {
            case "ENGLISH" -> "Reply strictly in crisp, professional English.";
            case "HINDI" -> "Reply strictly in clean Hindi (Devanagari script).";
            default -> "Reply strictly in natural, professional Hinglish (Hindi written in English/Latin letters, e.g., 'November 2026 mein kul ₹10,045.00 ki sale hui hai'). Do NOT switch to pure English.";
        };

        String finalPrompt = languageDirective + "\n\nShopkeeper Query: " + query;

        try {
            return chatClient.prompt()
                    .user(finalPrompt)
                    .functions(
                            "checkProductStock",
                            "getTodayTotalSales",
                            "getMonthlySalesSummary",
                            "getLowStockReorderList",
                            "checkUdhaarDetails",
                            "getTopSellingItems"
                    )
                    .call()
                    .content();
        } catch (Exception e) {
            return "Abhi request process nahi ho pa rahi hai. Kripya thodi der baad dubara koshish karein.";
        }
    }
}