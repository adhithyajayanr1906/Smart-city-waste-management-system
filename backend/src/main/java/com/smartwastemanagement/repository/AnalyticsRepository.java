package com.smartwastemanagement.repository;

import com.smartwastemanagement.entity.Analytics;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.time.Instant;
import java.util.List;

@Repository
public interface AnalyticsRepository extends MongoRepository<Analytics, String> {
    List<Analytics> findByRecordedDateBetween(Instant start, Instant end);
}
