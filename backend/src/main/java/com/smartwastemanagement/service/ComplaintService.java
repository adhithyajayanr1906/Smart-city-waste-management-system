package com.smartwastemanagement.service;

import com.smartwastemanagement.dto.request.CreateComplaintRequest;
import com.smartwastemanagement.entity.Complaint;
import com.smartwastemanagement.exception.ResourceNotFoundException;
import com.smartwastemanagement.repository.ComplaintRepository;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.List;

@Service
public class ComplaintService {

    private final ComplaintRepository complaintRepository;

    public ComplaintService(ComplaintRepository complaintRepository) {
        this.complaintRepository = complaintRepository;
    }

    public List<Complaint> getAllComplaints() {
        return complaintRepository.findByDeletedFalse();
    }

    public List<Complaint> getComplaintsByUser(String userId) {
        return complaintRepository.findByUserIdAndDeletedFalse(userId);
    }

    public Complaint getComplaintById(String id) {
        return complaintRepository.findById(id)
                .filter(comp -> !comp.isDeleted())
                .orElseThrow(() -> new ResourceNotFoundException("Complaint not found with ID: " + id));
    }

    public Complaint createComplaint(CreateComplaintRequest request) {
        Complaint complaint = new Complaint();
        complaint.setUserId(request.getUserId());
        complaint.setTitle(request.getTitle());
        complaint.setDescription(request.getDescription());
        complaint.setCategory(request.getCategory() != null ? request.getCategory() : "OVERFLOW");
        complaint.setPriority(request.getPriority() != null ? request.getPriority() : "MEDIUM");
        complaint.setStatus("OPEN");
        complaint.setCreatedAt(Instant.now());
        complaint.setUpdatedAt(Instant.now());

        return complaintRepository.save(complaint);
    }

    public Complaint updateComplaint(String id, CreateComplaintRequest request) {
        Complaint complaint = getComplaintById(id);
        complaint.setTitle(request.getTitle());
        complaint.setDescription(request.getDescription());
        complaint.setCategory(request.getCategory());
        complaint.setPriority(request.getPriority());
        complaint.setUpdatedAt(Instant.now());

        return complaintRepository.save(complaint);
    }

    public Complaint resolveComplaint(String id, String resolutionDetails) {
        Complaint complaint = getComplaintById(id);
        complaint.setStatus("RESOLVED");
        complaint.setResolutionDetails(resolutionDetails);
        complaint.setResolvedAt(Instant.now());
        complaint.setUpdatedAt(Instant.now());

        return complaintRepository.save(complaint);
    }

    public Complaint assignDriver(String id, String driverId) {
        Complaint complaint = getComplaintById(id);
        complaint.setStatus("IN_PROGRESS");
        complaint.setAssignedDriverId(driverId);
        complaint.setUpdatedAt(Instant.now());

        return complaintRepository.save(complaint);
    }

    public void deleteComplaint(String id) {
        Complaint complaint = getComplaintById(id);
        complaint.setDeleted(true);
        complaint.setUpdatedAt(Instant.now());
        complaintRepository.save(complaint);
    }
}
