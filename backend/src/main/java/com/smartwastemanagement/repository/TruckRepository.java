package com.smartwastemanagement.repository;

import com.smartwastemanagement.entity.Truck;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface TruckRepository extends MongoRepository<Truck, String> {
    Optional<Truck> findByTruckNumberAndDeletedFalse(String truckNumber);
    List<Truck> findByDeletedFalse();
    long countByDeletedFalse();
}
