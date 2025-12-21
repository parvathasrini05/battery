package com.project.battery.controllers;

import com.project.battery.config.JwtUtils;
import com.project.battery.models.User;
import com.project.battery.models.Customer;
import com.project.battery.repositories.UserRepository;
import com.project.battery.repositories.CustomerRepository;
import com.project.battery.services.UserService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin
public class AuthController {

    private final AuthenticationManager authenticationManager;
    private final JwtUtils jwtUtils;
    private final UserService userService;
    private final UserRepository userRepository;
    private final CustomerRepository customerRepository;

    public AuthController(AuthenticationManager authenticationManager,
                          JwtUtils jwtUtils,
                          UserService userService,
                          UserRepository userRepository,
                          CustomerRepository customerRepository) {
        this.authenticationManager = authenticationManager;
        this.jwtUtils = jwtUtils;
        this.userService = userService;
        this.userRepository = userRepository;
        this.customerRepository = customerRepository;
    }

    // =========================
    // REGISTER (USERS ONLY)
    // =========================
    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody User user) {
        try {
            // 1. Save the User through existing service
            User savedUser = userService.saveUser(user);

            // 2. ✅ AUTOMATION: Automatically create the Customer profile
            // This ensures every new user like 'Bhava' is immediately ready for warranty
            Customer customer = new Customer();
            customer.setUser(savedUser); // Link the OneToOne relationship
            customer.setFirstName(savedUser.getUsername()); // Placeholder name
            customer.setEmail(savedUser.getEmail());
            customer.setPhone("N/A"); // Default placeholder
            
            customerRepository.save(customer); // Save to DB

            return ResponseEntity.ok(savedUser);
        } catch (RuntimeException e) {
            return ResponseEntity
                    .status(HttpStatus.CONFLICT)
                    .body(Map.of("message", e.getMessage()));
        }
    }

    // =========================
    // LOGIN (ADMIN + USERS)
    // =========================
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Map<String, String> request) {

        String email = request.get("email");
        String password = request.get("password");

        try {
            // -------------------------------------------------
            // ✅ ADMIN LOGIN (HARDCODED)
            // -------------------------------------------------
            if ("adminsunpower@gmail.com".equals(email) && "admin123".equals(password)) {
                String role = "ADMIN";
                String token = jwtUtils.generateToken(email, role);

                return ResponseEntity.ok(Map.of(
                        "token", token,
                        "id", 0, // Placeholder ID for Admin
                        "username", "Admin",
                        "email", email,
                        "role", role
                ));
            }

        // -------------------------------------------------
        // ✅ NORMAL USER LOGIN (DATABASE)
        // -------------------------------------------------
            authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(email, password)
            );

            User user = userRepository.findByEmail(email)
                    .orElseThrow(() -> new RuntimeException("User not found"));

            String token = jwtUtils.generateToken(user.getEmail(), "CUSTOMER");

            return ResponseEntity.ok(Map.of(
                    "token", token,
                    "id", user.getId(), // ✅ Returning actual DB ID
                    "username", user.getUsername(),
                    "email", user.getEmail(),
                    "role", "CUSTOMER"
            ));

        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(Map.of("message", "Invalid email or password"));
        }
    }
    // =========================
    // ADMIN / DEBUG APIs
    // =========================
    @GetMapping("/users")
    public List<User> getAllUsers() {
        return userService.getAllUsers();
    }

    @DeleteMapping("/users/{id}")
    public void deleteUser(@PathVariable Long id) {
        userService.deleteUser(id);
    }
}
