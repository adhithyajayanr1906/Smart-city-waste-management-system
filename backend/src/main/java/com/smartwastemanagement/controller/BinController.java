package com.smartwastemanagement.controller;

import com.smartwastemanagement.dto.request.CreateBinRequest;
import com.smartwastemanagement.entity.Bin;
import com.smartwastemanagement.service.BinService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/bins")
public class BinController {

    private final BinService binService;

    public BinController(BinService binService) {
        this.binService = binService;
    }

    @GetMapping
    public ResponseEntity<List<Bin>> getAllBins() {
        return ResponseEntity.ok(binService.getAllBins());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Bin> getBinById(@PathVariable String id) {
        return ResponseEntity.ok(binService.getBinById(id));
    }

    @PostMapping
    public ResponseEntity<Bin> createBin(@Valid @RequestBody CreateBinRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(binService.createBin(request));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Bin> updateBin(
            @PathVariable String id,
            @Valid @RequestBody CreateBinRequest request
    ) {
        return ResponseEntity.ok(binService.updateBin(id, request));
    }

    @PatchMapping("/{id}/fill-level")
    public ResponseEntity<Bin> updateFillLevel(
            @PathVariable String id,
            @RequestParam double fillLevel
    ) {
        return ResponseEntity.ok(binService.updateFillLevel(id, fillLevel));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteBin(@PathVariable String id) {
        binService.deleteBin(id);
        return ResponseEntity.noContent().build();
    }
}
