package com.smartwastemanagement.service;

import com.smartwastemanagement.dto.response.DashboardResponse;
import com.smartwastemanagement.entity.Bin;
import com.smartwastemanagement.entity.Complaint;
import com.smartwastemanagement.repository.BinRepository;
import com.smartwastemanagement.repository.DriverRepository;
import com.smartwastemanagement.repository.TruckRepository;
import com.smartwastemanagement.repository.ComplaintRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class DashboardService {

    private final BinRepository binRepository;
    private final DriverRepository driverRepository;
    private final TruckRepository truckRepository;
    private final ComplaintRepository complaintRepository;

    public DashboardService(
            BinRepository binRepository,
            DriverRepository driverRepository,
            TruckRepository truckRepository,
            ComplaintRepository complaintRepository
    ) {
        this.binRepository = binRepository;
        this.driverRepository = driverRepository;
        this.truckRepository = truckRepository;
        this.complaintRepository = complaintRepository;
    }

    public DashboardResponse getDashboardStatistics() {
        long totalBins = binRepository.countByDeletedFalse();
        long fullBins = binRepository.countByCurrentFillLevelGreaterThanEqualAndDeletedFalse(80.0);
        long totalDrivers = driverRepository.countByDeletedFalse();
        long activeDrivers = driverRepository.countByStatusAndDeletedFalse("ON_ROUTE");
        long totalTrucks = truckRepository.countByDeletedFalse();
        long resolvedComplaints = complaintRepository.countByStatusAndDeletedFalse("RESOLVED");
        long openComplaints = complaintRepository.countByStatusAndDeletedFalse("OPEN");

        List<Bin> allBins = binRepository.findByDeletedFalse();
        List<Bin> recentBins = allBins.stream()
                .sorted((b1, b2) -> Double.compare(b2.getCurrentFillLevel(), b1.getCurrentFillLevel()))
                .limit(5)
                .collect(Collectors.toList());

        List<Complaint> allComplaints = complaintRepository.findByDeletedFalse();
        List<Complaint> recentComplaints = allComplaints.stream()
                .limit(5)
                .collect(Collectors.toList());

        return new DashboardResponse(
                totalBins,
                fullBins,
                totalDrivers,
                activeDrivers,
                totalTrucks,
                resolvedComplaints,
                openComplaints,
                recentBins,
                recentComplaints
        );
    }
}
