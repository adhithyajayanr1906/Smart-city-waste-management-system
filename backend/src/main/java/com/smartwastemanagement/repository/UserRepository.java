package com.smartwastemanagement.repository;

import com.smartwastemanagement.entity.User;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface UserRepository extends MongoRepository<User, String> {
    Optional<User> findByEmail(String email);
    boolean existsByEmail(String email);
    List<User> findByRoleAndDeletedFalse(com.smartwastemanagement.entity.Role role);
    List<User> findByDeletedFalse();
}
