package com.smartwastemanagement.repository;

import com.smartwastemanagement.entity.Complaint;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ComplaintRepository extends MongoRepository<Complaint, String> {
    List<Complaint> findByDeletedFalse();
    List<Complaint> findByUserIdAndDeletedFalse(String userId);
    long countByStatusAndDeletedFalse(String status);
}
