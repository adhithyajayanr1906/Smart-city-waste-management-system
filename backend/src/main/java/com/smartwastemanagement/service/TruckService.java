package com.smartwastemanagement.service;

import com.smartwastemanagement.dto.request.CreateTruckRequest;
import com.smartwastemanagement.entity.Truck;
import com.smartwastemanagement.exception.DuplicateResourceException;
import com.smartwastemanagement.exception.ResourceNotFoundException;
import com.smartwastemanagement.repository.TruckRepository;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.List;

@Service
public class TruckService {

    private final TruckRepository truckRepository;

    public TruckService(TruckRepository truckRepository) {
        this.truckRepository = truckRepository;
    }

    public List<Truck> getAllTrucks() {
        return truckRepository.findByDeletedFalse();
    }

    public Truck getTruckById(String id) {
        return truckRepository.findById(id)
                .filter(truck -> !truck.isDeleted())
                .orElseThrow(() -> new ResourceNotFoundException("Truck not found with ID: " + id));
    }

    public Truck createTruck(CreateTruckRequest request) {
        if (truckRepository.findByTruckNumberAndDeletedFalse(request.getTruckNumber()).isPresent()) {
            throw new DuplicateResourceException("Truck registration number already in use: " + request.getTruckNumber());
        }

        Truck truck = new Truck();
        truck.setTruckNumber(request.getTruckNumber());
        truck.setModel(request.getModel());
        truck.setCapacityKg(request.getCapacityKg());
        truck.setFuelType(request.getFuelType() != null ? request.getFuelType() : "DIESEL");
        truck.setStatus("ACTIVE");
        truck.setCreatedAt(Instant.now());
        truck.setUpdatedAt(Instant.now());

        return truckRepository.save(truck);
    }

    public Truck updateTruck(String id, CreateTruckRequest request) {
        Truck truck = getTruckById(id);

        if (!truck.getTruckNumber().equals(request.getTruckNumber())) {
            if (truckRepository.findByTruckNumberAndDeletedFalse(request.getTruckNumber()).isPresent()) {
                throw new DuplicateResourceException("Truck registration number already in use: " + request.getTruckNumber());
            }
            truck.setTruckNumber(request.getTruckNumber());
        }

        truck.setModel(request.getModel());
        truck.setCapacityKg(request.getCapacityKg());
        truck.setFuelType(request.getFuelType());
        truck.setUpdatedAt(Instant.now());

        return truckRepository.save(truck);
    }

    public void deleteTruck(String id) {
        Truck truck = getTruckById(id);
        truck.setDeleted(true);
        truck.setUpdatedAt(Instant.now());
        truckRepository.save(truck);
    }
}
