package com.project.battery.config;

import com.project.battery.services.UserService;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.dao.DaoAuthenticationProvider;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configurers.AbstractHttpConfigurer; 
import org.springframework.security.config.http.SessionCreationPolicy; 
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;


@Configuration
public class SecurityConfig {

    private final UserService userService;
    private final PasswordEncoder passwordEncoder;
    private final JwtAuthenticationFilter jwtAuthFilter; // 💡 Declared once

    // 💡 Single, Correct Constructor
    public SecurityConfig(UserService userService, PasswordEncoder passwordEncoder, JwtAuthenticationFilter jwtAuthFilter) {
        this.userService = userService;
        this.passwordEncoder = passwordEncoder;
        this.jwtAuthFilter = jwtAuthFilter; // Assigned the injected filter
    }

    // 1. Authentication Provider
    @Bean
    public DaoAuthenticationProvider authenticationProvider() {
        DaoAuthenticationProvider provider = new DaoAuthenticationProvider();
        provider.setUserDetailsService(userService);
        provider.setPasswordEncoder(passwordEncoder);
        return provider;
    }

    // 2. Authentication Manager
    @Bean
    public AuthenticationManager authenticationManager(AuthenticationConfiguration authConfig) throws Exception {
        return authConfig.getAuthenticationManager();
    }

    // 3. Security Filter Chain
    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
        http
            .csrf(AbstractHttpConfigurer::disable)
            // Note: CORS configuration should generally be defined separately
            .cors(AbstractHttpConfigurer::disable) 
            .sessionManagement(sess -> sess.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
            .authenticationProvider(authenticationProvider())
            
            // 💡 Add JWT filter before Spring's authentication filter (using the single, correct field)
            .addFilterBefore(jwtAuthFilter, UsernamePasswordAuthenticationFilter.class)

            .authorizeHttpRequests(auth -> auth

                // Public Access (Catalog, Auth, Warranty Checker)
                .requestMatchers("/api/auth/**").permitAll()
                .requestMatchers("/api/warranties/check/**").permitAll() 
                
                // Allow read-only access to products for all users
                .requestMatchers(
                    "/api/products", 
                    "/api/products/{id}", 
                    "/api/products/filter"
                ).permitAll() 
                
                // ADMIN access for Shop Management features - Role-Based Access Control
                // Note: The /api/products/admin/** is good practice for specific admin-only functions like stock update
                .requestMatchers("/api/products/admin/**").hasRole("ADMIN") 
                .requestMatchers("/api/customers", "/api/customers/{id}").hasRole("ADMIN") 
                .requestMatchers("/api/orders", "/api/orders/{id}").hasRole("ADMIN")
                .requestMatchers("/api/claims/**").hasRole("ADMIN")
                .requestMatchers("/api/services/**").hasRole("ADMIN")
                
                // Authenticated Access (Placing orders/service requests)
                .requestMatchers("/api/orders/create", "/api/services").authenticated()
             
                // Ensure any request not matched above MUST be authenticated
                .anyRequest().authenticated()
            );

        return http.build();
    }
}