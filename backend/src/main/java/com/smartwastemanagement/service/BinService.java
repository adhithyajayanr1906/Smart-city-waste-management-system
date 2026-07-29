package com.smartwastemanagement.service;

import com.smartwastemanagement.dto.request.CreateBinRequest;
import com.smartwastemanagement.entity.Bin;
import com.smartwastemanagement.exception.DuplicateResourceException;
import com.smartwastemanagement.exception.ResourceNotFoundException;
import com.smartwastemanagement.repository.BinRepository;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.List;

@Service
public class BinService {

    private final BinRepository binRepository;

    public BinService(BinRepository binRepository) {
        this.binRepository = binRepository;
    }

    public List<Bin> getAllBins() {
        return binRepository.findByDeletedFalse();
    }

    public Bin getBinById(String id) {
        return binRepository.findById(id)
                .filter(bin -> !bin.isDeleted())
                .orElseThrow(() -> new ResourceNotFoundException("Bin not found with ID: " + id));
    }

    public Bin createBin(CreateBinRequest request) {
        if (binRepository.findByBinCodeAndDeletedFalse(request.getBinCode()).isPresent()) {
            throw new DuplicateResourceException("Bin code already registered: " + request.getBinCode());
        }

        Bin bin = new Bin();
        bin.setBinCode(request.getBinCode());
        bin.setName(request.getName());
        bin.setType(request.getType() != null ? request.getType() : "SMART");
        bin.setLocation(request.getLocation());
        bin.setArea(request.getArea());
        bin.setCity(request.getCity());
        bin.setCapacityLiters(request.getCapacityLiters());
        bin.setCurrentFillLevel(0.0);
        bin.setStatus("ACTIVE");
        bin.setCreatedAt(Instant.now());
        bin.setUpdatedAt(Instant.now());

        return binRepository.save(bin);
    }

    public Bin updateBin(String id, CreateBinRequest request) {
        Bin bin = getBinById(id);

        // Check if bin code is modified and already exists
        if (!bin.getBinCode().equals(request.getBinCode())) {
            if (binRepository.findByBinCodeAndDeletedFalse(request.getBinCode()).isPresent()) {
                throw new DuplicateResourceException("Bin code already registered: " + request.getBinCode());
            }
            bin.setBinCode(request.getBinCode());
        }

        bin.setName(request.getName());
        bin.setType(request.getType());
        bin.setLocation(request.getLocation());
        bin.setArea(request.getArea());
        bin.setCity(request.getCity());
        bin.setCapacityLiters(request.getCapacityLiters());
        bin.setUpdatedAt(Instant.now());

        return binRepository.save(bin);
    }

    public Bin updateFillLevel(String id, double fillLevel) {
        if (fillLevel < 0.0 || fillLevel > 100.0) {
            throw new IllegalArgumentException("Fill level must be between 0 and 100 percent");
        }
        
        Bin bin = getBinById(id);
        bin.setCurrentFillLevel(fillLevel);
        bin.setUpdatedAt(Instant.now());
        
        if (fillLevel >= 80.0) {
            // Trigger notifications or alerts logic here in future
        }
        
        return binRepository.save(bin);
    }

    public void deleteBin(String id) {
        Bin bin = getBinById(id);
        bin.setDeleted(true);
        bin.setUpdatedAt(Instant.now());
        binRepository.save(bin);
    }
}
