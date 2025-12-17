package com.project.battery.controllers;

import com.project.battery.models.User;
import com.project.battery.services.UserService;
import com.project.battery.config.JwtUtils;
import com.project.battery.repositories.UserRepository;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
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

    // ✅ Constructor Injection (Preferred over @Autowired)
    public AuthController(AuthenticationManager authenticationManager, 
                          JwtUtils jwtUtils, 
                          UserService userService, 
                          UserRepository userRepository) {
        this.authenticationManager = authenticationManager;
        this.jwtUtils = jwtUtils;
        this.userService = userService;
        this.userRepository = userRepository;
    }

    /**
     * ✅ Register new user
     * The role is defaulted to "CUSTOMER" inside UserService.saveUser()
     */
    @PostMapping("/register")
    public User register(@RequestBody User user) {
        return userService.saveUser(user);
    }

    /**
     * ✅ Login & generate JWT
     * UPDATED: Now returns the Role and Username to the frontend.
     */
    @PostMapping("/login")
    public Map<String, Object> login(@RequestBody Map<String, String> request) {
        String email = request.get("email");
        String password = request.get("password");

        // 1. Authenticate the user
        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(email, password)
        );

        // 2. Fetch user from DB to get their assigned Role
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found: " + email));

        // 3. Generate Token
        String token = jwtUtils.generateToken(email);

        // 4. Return comprehensive response for the frontend
        return Map.of(
                "token", token,
                "email", user.getEmail(),
                "username", user.getUsername(),
                "role", user.getRole(), // Used by frontend for conditional routing
                "message", "Login successful"
        );
    }

    /**
     * ✅ Get all users (ADMIN only)
     * Access control is handled in SecurityConfig.
     */
    @GetMapping("/users")
    public List<User> getAllUsers() {
        return userService.getAllUsers();
    }

    /**
     * ✅ Delete user (ADMIN only)
     */
    @DeleteMapping("/users/{id}")
    public void deleteUser(@PathVariable Long id) {
        userService.deleteUser(id);
    }
}