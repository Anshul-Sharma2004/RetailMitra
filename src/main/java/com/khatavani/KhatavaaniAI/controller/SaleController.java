package com.khatavani.KhatavaaniAI.controller;

import com.khatavani.KhatavaaniAI.dto.CreateSaleRequest;
import com.khatavani.KhatavaaniAI.entity.Sale;
import com.khatavani.KhatavaaniAI.service.SaleService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/sales")
@RequiredArgsConstructor
public class SaleController {

    private final SaleService saleService;

    @PostMapping("/create")
    public ResponseEntity createSale(@RequestBody CreateSaleRequest request) {
        Sale saved = saleService.createSale(request);
        return new ResponseEntity(saleService.mapSaleToResponse(saved), HttpStatus.CREATED);
    }

    @GetMapping
    public ResponseEntity getAllSales() {
        return ResponseEntity.ok(saleService.getAllSalesForCurrentShopkeeper());
    }
}