package com.smartwastemanagement;

import com.smartwastemanagement.entity.Role;
import com.smartwastemanagement.entity.User;
import com.smartwastemanagement.repository.UserRepository;
import org.junit.jupiter.api.Assertions;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.data.mongodb.core.MongoTemplate;

import java.time.Instant;
import java.util.Optional;

@SpringBootTest
public class DatabaseConnectionTest {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private MongoTemplate mongoTemplate;

    @Test
    public void testMongoDbConnectionAndCrud() {
        System.out.println(">>> Starting local MongoDB CRUD verification test...");

        // Verify connection state
        Assertions.assertNotNull(mongoTemplate, "MongoTemplate must be injected");
        String databaseName = mongoTemplate.getDb().getName();
        System.out.println("Connected successfully. MongoDB Database Name: " + databaseName);

        // CRUD Test: Create temporary test profile
        String testEmail = "temp-tester-" + System.currentTimeMillis() + "@ecosync.com";
        User user = new User();
        user.setName("Database Connection Tester");
        user.setEmail(testEmail);
        user.setPassword("secret-test-password");
        user.setRole(Role.ADMIN);
        user.setPhone("1234567890");
        user.setEnabled(true);
        user.setCreatedAt(Instant.now());
        
        System.out.println("Saving test profile: " + testEmail);
        User savedUser = userRepository.save(user);
        Assertions.assertNotNull(savedUser.getId(), "User saved ID cannot be null");
        System.out.println("Test profile saved with ID: " + savedUser.getId());

        // CRUD Test: Read and verify fields
        Optional<User> foundUserOpt = userRepository.findByEmail(testEmail);
        Assertions.assertTrue(foundUserOpt.isPresent(), "Saved tester profile must be retrieved");
        User foundUser = foundUserOpt.get();
        Assertions.assertEquals("Database Connection Tester", foundUser.getName());
        System.out.println("Test profile retrieved successfully and verified.");

        // CRUD Test: Delete profile to leave DB clean
        userRepository.delete(foundUser);
        Optional<User> emptyUserOpt = userRepository.findByEmail(testEmail);
        Assertions.assertFalse(emptyUserOpt.isPresent(), "Tester profile must be deleted");
        System.out.println("Test profile deleted successfully. MongoDB CRUD test completes with success!");
    }
}
