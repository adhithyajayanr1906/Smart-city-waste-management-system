package com.smartwastemanagement.entity;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.Instant;
import java.util.HashMap;
import java.util.Map;

@Document(collection = "checklist")
public class Checklist {
    @Id
    private String id;
    private String driverId;
    private String truckId;
    private Instant completedAt = Instant.now();
    private Map<String, Boolean> tasks = new HashMap<>(); // taskName -> isDone

    public Checklist() {
    }

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getDriverId() {
        return driverId;
    }

    public void setDriverId(String driverId) {
        this.driverId = driverId;
    }

    public String getTruckId() {
        return truckId;
    }

    public void setTruckId(String truckId) {
        this.truckId = truckId;
    }

    public Instant getCompletedAt() {
        return completedAt;
    }

    public void setCompletedAt(Instant completedAt) {
        this.completedAt = completedAt;
    }

    public Map<String, Boolean> getTasks() {
        return tasks;
    }

    public void setTasks(Map<String, Boolean> tasks) {
        this.tasks = tasks;
    }
}
