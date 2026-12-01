package com.khatavani.KhatavaaniAI.controller;

import com.khatavani.KhatavaaniAI.service.StoreSettingsService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/settings")
@RequiredArgsConstructor
public class StoreSettingsController {

    private final StoreSettingsService storeSettingsService;

    @GetMapping
    public ResponseEntity getStoreSettings() {
        return ResponseEntity.ok(storeSettingsService.getSettingsForCurrentShopkeeper());
    }

    @PutMapping
    public ResponseEntity updateStoreSettings(@RequestBody Map payload) {
        return ResponseEntity.ok(storeSettingsService.updateSettingsForCurrentShopkeeper(payload));
    }
}