package com.smartwastemanagement.dto.response;

import com.smartwastemanagement.entity.Bin;
import com.smartwastemanagement.entity.Complaint;

import java.util.List;

public class DashboardResponse {
    private long totalBins;
    private long fullBins;
    private long totalDrivers;
    private long activeDrivers;
    private long totalTrucks;
    private long resolvedComplaints;
    private long openComplaints;
    private List<Bin> recentBins;
    private List<Complaint> recentComplaints;

    public DashboardResponse() {
    }

    public DashboardResponse(
            long totalBins, 
            long fullBins, 
            long totalDrivers, 
            long activeDrivers, 
            long totalTrucks, 
            long resolvedComplaints, 
            long openComplaints, 
            List<Bin> recentBins, 
            List<Complaint> recentComplaints
    ) {
        this.totalBins = totalBins;
        this.fullBins = fullBins;
        this.totalDrivers = totalDrivers;
        this.activeDrivers = activeDrivers;
        this.totalTrucks = totalTrucks;
        this.resolvedComplaints = resolvedComplaints;
        this.openComplaints = openComplaints;
        this.recentBins = recentBins;
        this.recentComplaints = recentComplaints;
    }

    public long getTotalBins() {
        return totalBins;
    }

    public void setTotalBins(long totalBins) {
        this.totalBins = totalBins;
    }

    public long getFullBins() {
        return fullBins;
    }

    public void setFullBins(long fullBins) {
        this.fullBins = fullBins;
    }

    public long getTotalDrivers() {
        return totalDrivers;
    }

    public void setTotalDrivers(long totalDrivers) {
        this.totalDrivers = totalDrivers;
    }

    public long getActiveDrivers() {
        return activeDrivers;
    }

    public void setActiveDrivers(long activeDrivers) {
        this.activeDrivers = activeDrivers;
    }

    public long getTotalTrucks() {
        return totalTrucks;
    }

    public void setTotalTrucks(long totalTrucks) {
        this.totalTrucks = totalTrucks;
    }

    public long getResolvedComplaints() {
        return resolvedComplaints;
    }

    public void setResolvedComplaints(long resolvedComplaints) {
        this.resolvedComplaints = resolvedComplaints;
    }

    public long getOpenComplaints() {
        return openComplaints;
    }

    public void setOpenComplaints(long openComplaints) {
        this.openComplaints = openComplaints;
    }

    public List<Bin> getRecentBins() {
        return recentBins;
    }

    public void setRecentBins(List<Bin> recentBins) {
        this.recentBins = recentBins;
    }

    public List<Complaint> getRecentComplaints() {
        return recentComplaints;
    }

    public void setRecentComplaints(List<Complaint> recentComplaints) {
        this.recentComplaints = recentComplaints;
    }
}
