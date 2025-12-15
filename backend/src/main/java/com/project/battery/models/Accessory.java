package com.project.battery.models;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import java.math.BigDecimal; // Recommended for currency

@Entity
public class Accessory {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    private String name; // e.g., "Distilled Water (1L)", "Battery Stand", "Service Fee - Refill"
    private String category; // e.g., "Liquid", "Hardware", "Service"
    private int stockQuantity;
    private BigDecimal price;
    
    // Getters, Setters, Constructors (omitted for brevity)
    
    // Example: setStockQuantity(int stockQuantity) { this.stockQuantity = stockQuantity; }
}