package com.smartwastemanagement.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public class CreateBinRequest {

    @NotBlank(message = "Bin code is required")
    private String binCode;

    @NotBlank(message = "Location name is required")
    private String name;

    private String type = "SMART";

    @NotNull(message = "Location coordinates are required")
    @Size(min = 2, max = 2, message = "Coordinates must contain exactly longitude and latitude")
    private double[] location;

    private String area;

    @NotBlank(message = "City is required")
    private String city;

    private double capacityLiters = 120.0;

    public CreateBinRequest() {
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
}
