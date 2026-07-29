package com.smartwastemanagement.entity;

import jakarta.validation.constraints.NotBlank;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.index.Indexed;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.Instant;

@Document(collection = "bins")
public class Bin {

    @Id
    private String id;

    @NotBlank(message = "Bin code is required")
    @Indexed(unique = true)
    private String binCode;

    @NotBlank(message = "Location name is required")
    private String name;

    private String type = "SMART"; // SMART, MUNICIPAL, RECYCLABLE

    // GeoJSON coordinate: [longitude, latitude]
    private double[] location;

    private String area;
    private String city;

    private double capacityLiters;

    private double currentFillLevel = 0.0; // percentage (0 - 100)

    private String status = "ACTIVE"; // ACTIVE, UNDER_MAINTENANCE, DECOMMISSIONED

    private Instant lastCollectedAt;
    private Instant createdAt = Instant.now();
    private Instant updatedAt = Instant.now();
    private boolean deleted = false;

    public Bin() {
    }

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getBinCode() {
        return binCode;
    }

    public void setBinCode(String binCode) {
        this.binCode = binCode;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getType() {
        return type;
    }

    public void setType(String type) {
        this.type = type;
    }

    public double[] getLocation() {
        return location;
    }

    public void setLocation(double[] location) {
        this.location = location;
    }

    public String getArea() {
        return area;
    }

    public void setArea(String area) {
        this.area = area;
    }

    public String getCity() {
        return city;
    }

    public void setCity(String city) {
        this.city = city;
    }

    public double getCapacityLiters() {
        return capacityLiters;
    }

    public void setCapacityLiters(double capacityLiters) {
        this.capacityLiters = capacityLiters;
    }

    public double getCurrentFillLevel() {
        return currentFillLevel;
    }

    public void setCurrentFillLevel(double currentFillLevel) {
        this.currentFillLevel = currentFillLevel;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public Instant getLastCollectedAt() {
        return lastCollectedAt;
    }

    public void setLastCollectedAt(Instant lastCollectedAt) {
        this.lastCollectedAt = lastCollectedAt;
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
