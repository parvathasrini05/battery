package com.project.battery.models;

import jakarta.persistence.*;
import java.math.BigDecimal;

@Entity
@Table(name = "accessory") // Ensure this matches your DB table name exactly
public class Accessory {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    private String name;
    private String category;
    
    @Column(name = "stock_quantity")
    private int stockQuantity;
    
    private BigDecimal price;

    // --- CRITICAL FIX: Add these Public Getters ---
    public Long getId() { return id; }
    public String getName() { return name; }
    public String getCategory() { return category; }
    public int getStockQuantity() { return stockQuantity; }
    public BigDecimal getPrice() { return price; }

    // --- Add these Public Setters ---
    public void setId(Long id) { this.id = id; }
    public void setName(String name) { this.name = name; }
    public void setCategory(String category) { this.category = category; }
    public void setStockQuantity(int stockQuantity) { this.stockQuantity = stockQuantity; }
    public void setPrice(BigDecimal price) { this.price = price; }
}