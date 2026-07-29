package com.smartwastemanagement.entity;

import jakarta.validation.constraints.NotBlank;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.index.Indexed;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.Instant;

@Document(collection = "trucks")
public class Truck {

    @Id
    private String id;

    @NotBlank(message = "Truck number is required")
    @Indexed(unique = true)
    private String truckNumber;

    @NotBlank(message = "Model is required")
    private String model;

    private double capacityKg;

    private String fuelType = "DIESEL"; // DIESEL, CNG, ELECTRIC, PETROL

    private String status = "ACTIVE"; // ACTIVE, IN_MAINTENANCE, INACTIVE

    private Instant lastMaintenanceAt;
    private Instant createdAt = Instant.now();
    private Instant updatedAt = Instant.now();
    private boolean deleted = false;

    public Truck() {
    }

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getTruckNumber() {
        return truckNumber;
    }

    public void setTruckNumber(String truckNumber) {
        this.truckNumber = truckNumber;
    }

    public String getModel() {
        return model;
    }

    public void setModel(String model) {
        this.model = model;
    }

    public double getCapacityKg() {
        return capacityKg;
    }

    public void setCapacityKg(double capacityKg) {
        this.capacityKg = capacityKg;
    }

    public String getFuelType() {
        return fuelType;
    }

    public void setFuelType(String fuelType) {
        this.fuelType = fuelType;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public Instant getLastMaintenanceAt() {
        return lastMaintenanceAt;
    }

    public void setLastMaintenanceAt(Instant lastMaintenanceAt) {
        this.lastMaintenanceAt = lastMaintenanceAt;
    }

    public Instant getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(Instant createdAt) {
        this.createdAt = createdAt;
    }

    public Instant getUpdatedAt() {
        return updatedAt;
    }

    public void setUpdatedAt(Instant updatedAt) {
        this.updatedAt = updatedAt;
    }

    public boolean isDeleted() {
        return deleted;
    }

    public void setDeleted(boolean deleted) {
        this.deleted = deleted;
    }
}
