package com.project.battery.config;

import com.project.battery.services.UserService;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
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
    private final JwtAuthenticationFilter jwtAuthFilter;

    public SecurityConfig(UserService userService, PasswordEncoder passwordEncoder, JwtAuthenticationFilter jwtAuthFilter) {
        this.userService = userService;
        this.passwordEncoder = passwordEncoder;
        this.jwtAuthFilter = jwtAuthFilter;
    }

    @Bean
    public DaoAuthenticationProvider authenticationProvider() {
        DaoAuthenticationProvider provider = new DaoAuthenticationProvider();
        provider.setUserDetailsService(userService);
        provider.setPasswordEncoder(passwordEncoder);
        return provider;
    }

    @Bean
    public AuthenticationManager authenticationManager(AuthenticationConfiguration authConfig) throws Exception {
        return authConfig.getAuthenticationManager();
    }

    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
        http
            .csrf(AbstractHttpConfigurer::disable)
            .cors(AbstractHttpConfigurer::disable) 
            .sessionManagement(sess -> sess.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
            .authenticationProvider(authenticationProvider())
            .addFilterBefore(jwtAuthFilter, UsernamePasswordAuthenticationFilter.class)

            .authorizeHttpRequests(auth -> auth
                // 1. PUBLIC ACCESS
                // Registration and Login must be open to everyone
                .requestMatchers("/api/auth/register", "/api/auth/login").permitAll()
                // Warranty checker is public so customers can check without logging in
                .requestMatchers("/api/warranties/check/**").permitAll() 

                // 2. LOGGED-IN USER ACCESS (CUSTOMERS & ADMINS)
                // Requirement: Only logged-in users can view products, accessories, and request services
                .requestMatchers("/api/products/**").authenticated()
                .requestMatchers("/api/accessories/**").authenticated()
                .requestMatchers("/api/orders/create").authenticated()
                .requestMatchers(HttpMethod.POST, "/api/services").authenticated()

                // 3. ADMIN ONLY ACCESS
                // Product Management (Add/Update/Delete)
                .requestMatchers(HttpMethod.POST, "/api/products/**").hasRole("ADMIN")
                .requestMatchers(HttpMethod.PUT, "/api/products/**").hasRole("ADMIN")
                .requestMatchers(HttpMethod.DELETE, "/api/products/**").hasRole("ADMIN")
                
                // Inventory & Accessory Management
                .requestMatchers(HttpMethod.POST, "/api/accessories/**").hasRole("ADMIN")
                .requestMatchers(HttpMethod.PUT, "/api/accessories/**").hasRole("ADMIN")
                .requestMatchers(HttpMethod.DELETE, "/api/accessories/**").hasRole("ADMIN")

                // Customer & Order Management
                .requestMatchers("/api/customers/**").hasRole("ADMIN")
                .requestMatchers("/api/orders").hasRole("ADMIN")
                .requestMatchers("/api/orders/{id}").hasRole("ADMIN")
                .requestMatchers("/api/orders/report/**").hasRole("ADMIN")

                // Claims & Service Management
                .requestMatchers("/api/claims/**").hasRole("ADMIN")
                .requestMatchers(HttpMethod.GET, "/api/services/**").hasRole("ADMIN")
                .requestMatchers(HttpMethod.DELETE, "/api/services/**").hasRole("ADMIN")
                
                // Warranty Registration
                .requestMatchers("/api/warranties/create/**").hasRole("ADMIN")

                // 4. CATCH-ALL
                .anyRequest().authenticated()
            );

        return http.build();
    }
}