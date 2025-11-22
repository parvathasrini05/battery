package com.project.battery.config;

import com.project.battery.services.UserService;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.dao.DaoAuthenticationProvider;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
<<<<<<< Updated upstream
<<<<<<< Updated upstream
import org.springframework.security.config.annotation.web.configurers.AbstractHttpConfigurer; 
import org.springframework.security.config.http.SessionCreationPolicy; 
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter; // IMPORTANT
=======
import org.springframework.security.config.annotation.web.configurers.AbstractHttpConfigurer;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
>>>>>>> Stashed changes
=======
import org.springframework.security.config.annotation.web.configurers.AbstractHttpConfigurer;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
>>>>>>> Stashed changes

@Configuration
public class SecurityConfig {

    private final UserService userService;
    private final PasswordEncoder passwordEncoder;
<<<<<<< Updated upstream
<<<<<<< Updated upstream
    private final JwtAuthenticationFilter jwtAuthFilter; // Injected JWT Filter

    // Constructor updated to inject JwtAuthenticationFilter
    public SecurityConfig(UserService userService, PasswordEncoder passwordEncoder, JwtAuthenticationFilter jwtAuthFilter) {
        this.userService = userService;
        this.passwordEncoder = passwordEncoder;
        this.jwtAuthFilter = jwtAuthFilter;
    }

    // ✅ 1. Authentication Provider (No change)
=======
    private final JwtAuthenticationFilter jwtAuthenticationFilter;

    // Injecting JwtAuthenticationFilter here
    public SecurityConfig(UserService userService, PasswordEncoder passwordEncoder, JwtAuthenticationFilter jwtAuthenticationFilter) {
        this.userService = userService;
        this.passwordEncoder = passwordEncoder;
        this.jwtAuthenticationFilter = jwtAuthenticationFilter;
    }

>>>>>>> Stashed changes
=======
    private final JwtAuthenticationFilter jwtAuthenticationFilter;

    // Injecting JwtAuthenticationFilter here
    public SecurityConfig(UserService userService, PasswordEncoder passwordEncoder, JwtAuthenticationFilter jwtAuthenticationFilter) {
        this.userService = userService;
        this.passwordEncoder = passwordEncoder;
        this.jwtAuthenticationFilter = jwtAuthenticationFilter;
    }

>>>>>>> Stashed changes
    @Bean
    public DaoAuthenticationProvider authenticationProvider() {
        DaoAuthenticationProvider provider = new DaoAuthenticationProvider();
        provider.setUserDetailsService(userService);
        provider.setPasswordEncoder(passwordEncoder);
        return provider;
    }

<<<<<<< Updated upstream
<<<<<<< Updated upstream
    // ✅ 2. Authentication Manager (No change)
=======
>>>>>>> Stashed changes
=======
>>>>>>> Stashed changes
    @Bean
    public AuthenticationManager authenticationManager(AuthenticationConfiguration authConfig) throws Exception {
        return authConfig.getAuthenticationManager();
    }

<<<<<<< Updated upstream
<<<<<<< Updated upstream
    // ✅ 3. Security Filter Chain - MODIFIED for JWT and Role-Based Access
=======
>>>>>>> Stashed changes
=======
>>>>>>> Stashed changes
    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
        http
            .csrf(AbstractHttpConfigurer::disable)
<<<<<<< Updated upstream
<<<<<<< Updated upstream
=======
            .cors(cors -> cors.disable()) // Add or configure CORS properly if needed
            .sessionManagement(sess -> sess.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
>>>>>>> Stashed changes
=======
            .cors(cors -> cors.disable()) // Add or configure CORS properly if needed
            .sessionManagement(sess -> sess.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
>>>>>>> Stashed changes
            .authenticationProvider(authenticationProvider())
            // Configure stateless session management for JWT
            .sessionManagement(sess -> sess.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
            
            // ADD JWT filter before Spring's authentication filter
            .addFilterBefore(jwtAuthFilter, UsernamePasswordAuthenticationFilter.class)

            .authorizeHttpRequests(auth -> auth
<<<<<<< Updated upstream
<<<<<<< Updated upstream
                .requestMatchers("/api/auth/**").permitAll() // Allow register & login
                
                // ADMIN access for Shop Management features - Role-Based Access Control
                .requestMatchers("/api/products/**", "/api/claims/**", "/api/orders/**", "/api/services/**").hasRole("ADMIN")
                
                // Public access for warranty checking (We'll build this endpoint next)
                .requestMatchers("/api/warranties/check/**").permitAll() 
                
                // Everything else requires authentication
=======
=======
>>>>>>> Stashed changes
                // Allow public access (Auth, Product Catalog view, and Warranty Checker)
                .requestMatchers("/api/auth/**").permitAll()
                .requestMatchers("/api/products", "/api/products/{id}").permitAll() // Read-only access to catalog
                .requestMatchers("/api/warranties/check/**").permitAll() // Public warranty checker

                // Restrict critical Inventory/Management operations to ADMIN
                .requestMatchers("/api/products/admin/**", "/api/products/{id}").hasRole("ADMIN") // CRUD & Inventory Updates
                .requestMatchers("/api/customers", "/api/customers/{id}").hasRole("ADMIN") // Customer CRUD
                .requestMatchers("/api/orders", "/api/orders/{id}").hasRole("ADMIN") // Order viewing/management
                .requestMatchers("/api/claims/**").hasRole("ADMIN") // Claim processing
                .requestMatchers("/api/services/**").hasRole("ADMIN") // Service request processing
                
                // Allow authenticated users to place orders/service requests for themselves
                .requestMatchers("/api/orders/create", "/api/services").authenticated()
                
                // Catch-all for any other request not explicitly permitted
<<<<<<< Updated upstream
>>>>>>> Stashed changes
=======
>>>>>>> Stashed changes
                .anyRequest().authenticated()
            )
            .addFilterBefore(jwtAuthenticationFilter, UsernamePasswordAuthenticationFilter.class);

        return http.build();
    }
}