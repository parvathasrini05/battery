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
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

import java.util.Arrays;
import java.util.List;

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
            // ✅ UPDATED: Added proper CORS configuration for Vite/Frontend
            .cors(cors -> cors.configurationSource(request -> {
                CorsConfiguration config = new CorsConfiguration();
                config.setAllowedOrigins(List.of("http://localhost:3000"));
                config.setAllowedMethods(Arrays.asList("GET", "POST", "PUT", "DELETE", "OPTIONS"));
                config.setAllowedHeaders(List.of("*"));
                config.setAllowCredentials(true);
                return config;
            }))
            .sessionManagement(sess -> sess.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
            .authenticationProvider(authenticationProvider())
            .addFilterBefore(jwtAuthFilter, UsernamePasswordAuthenticationFilter.class)
            .authorizeHttpRequests(auth -> auth
                // 1. PUBLIC
                .requestMatchers("/api/auth/register", "/api/auth/login").permitAll()
                .requestMatchers("/api/warranties/check/**").permitAll() 
              
                // 2. AUTHENTICATED (CUSTOMERS + ADMIN)
                .requestMatchers("/api/notifications/**").authenticated() 
                .requestMatchers("/api/products/**").authenticated()      
                .requestMatchers("/api/accessories/**").authenticated()
                .requestMatchers("/api/orders/create").authenticated()
                .requestMatchers("/api/warranties/my-warranties/**").authenticated()
                .requestMatchers(HttpMethod.POST, "/api/services").authenticated()

                // 3. ADMIN ONLY
                .requestMatchers(HttpMethod.POST, "/api/products/**", "/api/accessories/**").hasAnyAuthority("ADMIN", "ROLE_ADMIN")
                .requestMatchers(HttpMethod.PUT, "/api/products/**", "/api/accessories/**").hasAnyAuthority("ADMIN", "ROLE_ADMIN")
                .requestMatchers(HttpMethod.DELETE, "/api/products/**", "/api/accessories/**").hasAnyAuthority("ADMIN", "ROLE_ADMIN")
                .requestMatchers("/api/warranties/register").hasAnyAuthority("ADMIN", "ROLE_ADMIN")
                .requestMatchers("/api/warranties/all").hasAnyAuthority("ADMIN", "ROLE_ADMIN")
                .requestMatchers("/api/customers/**", "/api/orders", "/api/claims/**").hasAnyAuthority("ADMIN", "ROLE_ADMIN")
                .requestMatchers(HttpMethod.GET, "/api/services/**").hasAnyAuthority("ADMIN", "ROLE_ADMIN")
                .requestMatchers("/api/admin/dashboard/**").hasAnyAuthority("ADMIN", "ROLE_ADMIN")
               
                .anyRequest().authenticated()
            );

        return http.build();
    }
}