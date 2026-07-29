package com.smartwastemanagement.controller;

import com.smartwastemanagement.dto.request.CreateComplaintRequest;
import com.smartwastemanagement.entity.Complaint;
import com.smartwastemanagement.service.ComplaintService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/complaints")
public class ComplaintController {

    private final ComplaintService complaintService;

    public ComplaintController(ComplaintService complaintService) {
        this.complaintService = complaintService;
    }

    @GetMapping
    public ResponseEntity<List<Complaint>> getAllComplaints() {
        return ResponseEntity.ok(complaintService.getAllComplaints());
    }

    @GetMapping("/user/{userId}")
    public ResponseEntity<List<Complaint>> getComplaintsByUser(@PathVariable String userId) {
        return ResponseEntity.ok(complaintService.getComplaintsByUser(userId));
    }

    @GetMapping("/{id}")
    public ResponseEntity<Complaint> getComplaintById(@PathVariable String id) {
        return ResponseEntity.ok(complaintService.getComplaintById(id));
    }

    @PostMapping
    public ResponseEntity<Complaint> createComplaint(@Valid @RequestBody CreateComplaintRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(complaintService.createComplaint(request));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Complaint> updateComplaint(
            @PathVariable String id,
            @Valid @RequestBody CreateComplaintRequest request
    ) {
        return ResponseEntity.ok(complaintService.updateComplaint(id, request));
    }

    @PatchMapping("/{id}/resolve")
    public ResponseEntity<Complaint> resolveComplaint(
            @PathVariable String id,
            @RequestParam String resolutionDetails
    ) {
        return ResponseEntity.ok(complaintService.resolveComplaint(id, resolutionDetails));
    }

    @PatchMapping("/{id}/assign")
    public ResponseEntity<Complaint> assignDriver(
            @PathVariable String id,
            @RequestParam String driverId
    ) {
        return ResponseEntity.ok(complaintService.assignDriver(id, driverId));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteComplaint(@PathVariable String id) {
        complaintService.deleteComplaint(id);
        return ResponseEntity.noContent().build();
    }
}
