package com.smartwastemanagement.repository;

import com.smartwastemanagement.entity.Bin;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface BinRepository extends MongoRepository<Bin, String> {
    Optional<Bin> findByBinCodeAndDeletedFalse(String binCode);
    List<Bin> findByDeletedFalse();
    long countByDeletedFalse();
    long countByCurrentFillLevelGreaterThanEqualAndDeletedFalse(double fillLevelThreshold);
}
