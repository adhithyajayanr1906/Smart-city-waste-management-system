package com.smartwastemanagement.entity;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.Instant;

@Document(collection = "analytics")
public class Analytics {
    @Id
    private String id;
    private Instant recordedDate = Instant.now();
    private double wasteCollectedKg;
    private double recyclingRate;
    private double fuelEfficiency;

    public Analytics() {
    }

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public Instant getRecordedDate() {
        return recordedDate;
    }

    public void setRecordedDate(Instant recordedDate) {
        this.recordedDate = recordedDate;
    }

    public double getWasteCollectedKg() {
        return wasteCollectedKg;
    }

    public void setWasteCollectedKg(double wasteCollectedKg) {
        this.wasteCollectedKg = wasteCollectedKg;
    }

    public double getRecyclingRate() {
        return recyclingRate;
    }

    public void setRecyclingRate(double recyclingRate) {
        this.recyclingRate = recyclingRate;
    }

    public double getFuelEfficiency() {
        return fuelEfficiency;
    }

    public void setFuelEfficiency(double fuelEfficiency) {
        this.fuelEfficiency = fuelEfficiency;
    }
}
