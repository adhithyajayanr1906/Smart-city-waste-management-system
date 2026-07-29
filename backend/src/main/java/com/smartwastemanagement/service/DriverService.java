package com.smartwastemanagement.service;

import com.smartwastemanagement.dto.request.CreateDriverRequest;
import com.smartwastemanagement.entity.Driver;
import com.smartwastemanagement.exception.DuplicateResourceException;
import com.smartwastemanagement.exception.ResourceNotFoundException;
import com.smartwastemanagement.repository.DriverRepository;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.List;

@Service
public class DriverService {

    private final DriverRepository driverRepository;

    public DriverService(DriverRepository driverRepository) {
        this.driverRepository = driverRepository;
    }

    public List<Driver> getAllDrivers() {
        return driverRepository.findByDeletedFalse();
    }

    public Driver getDriverById(String id) {
        return driverRepository.findById(id)
                .filter(drv -> !drv.isDeleted())
                .orElseThrow(() -> new ResourceNotFoundException("Driver not found with ID: " + id));
    }

    public Driver createDriver(CreateDriverRequest request) {
        if (driverRepository.findByLicenseNumberAndDeletedFalse(request.getLicenseNumber()).isPresent()) {
            throw new DuplicateResourceException("License number already registered: " + request.getLicenseNumber());
        }

        Driver driver = new Driver();
        driver.setUserId(request.getUserId());
        driver.setName(request.getName());
        driver.setLicenseNumber(request.getLicenseNumber());
        driver.setPhone(request.getPhone());
        driver.setVehicleType(request.getVehicleType() != null ? request.getVehicleType() : "HEAVY_TRUCK");
        driver.setStatus("AVAILABLE");
        driver.setRating(5.0);
        driver.setCreatedAt(Instant.now());
        driver.setUpdatedAt(Instant.now());

        return driverRepository.save(driver);
    }

    public Driver updateDriver(String id, CreateDriverRequest request) {
        Driver driver = getDriverById(id);

        if (!driver.getLicenseNumber().equals(request.getLicenseNumber())) {
            if (driverRepository.findByLicenseNumberAndDeletedFalse(request.getLicenseNumber()).isPresent()) {
                throw new DuplicateResourceException("License number already registered: " + request.getLicenseNumber());
            }
            driver.setLicenseNumber(request.getLicenseNumber());
        }

        driver.setName(request.getName());
        driver.setPhone(request.getPhone());
        driver.setVehicleType(request.getVehicleType());
        driver.setUserId(request.getUserId());
        driver.setUpdatedAt(Instant.now());

        return driverRepository.save(driver);
    }

    public void deleteDriver(String id) {
        Driver driver = getDriverById(id);
        driver.setDeleted(true);
        driver.setUpdatedAt(Instant.now());
        driverRepository.save(driver);
    }
}
