package com.smartwastemanagement.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Positive;

public class CreateTruckRequest {

    @NotBlank(message = "Truck registration number is required")
    private String truckNumber;

    @NotBlank(message = "Model is required")
    private String model;

    @Positive(message = "Capacity in kilograms must be positive")
    private double capacityKg;

    private String fuelType = "DIESEL";

    public CreateTruckRequest() {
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
}
