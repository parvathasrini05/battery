package com.project.battery.repositories;

import com.project.battery.models.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {
    // Custom method to find user by email (used for login and JWT validation)
    Optional<User> findByEmail(String email);
}
