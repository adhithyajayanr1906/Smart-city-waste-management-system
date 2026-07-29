package com.smartwastemanagement.repository;

import com.smartwastemanagement.entity.Driver;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface DriverRepository extends MongoRepository<Driver, String> {
    Optional<Driver> findByLicenseNumberAndDeletedFalse(String licenseNumber);
    List<Driver> findByDeletedFalse();
    long countByDeletedFalse();
    long countByStatusAndDeletedFalse(String status);
}
