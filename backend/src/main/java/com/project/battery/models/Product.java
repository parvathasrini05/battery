package com.project.battery.models;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import java.math.BigDecimal; // For precise currency

@Entity
@Table(name = "products")
public class Product {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    private String brand;
    private String type; // e.g., 'Four-wheeler', 'Inverter'
    private Integer capacityAh; // e.g., 150
    private Integer warrantyMonths; // e.g., 36

    private BigDecimal price; // UPDATED to BigDecimal
    private int stock;

    public Product() {}

    // You should manually update any existing parameterized constructors

    // ----- Getters and Setters -----
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getBrand() { return brand; }
    public void setBrand(String brand) { this.brand = brand; }

    // New Getters and Setters
    public String getType() { return type; }
    public void setType(String type) { this.type = type; }

    public Integer getCapacityAh() { return capacityAh; }
    public void setCapacityAh(Integer capacityAh) { this.capacityAh = capacityAh; }

    public Integer getWarrantyMonths() { return warrantyMonths; }
    public void setWarrantyMonths(Integer warrantyMonths) { this.warrantyMonths = warrantyMonths; }

    // Price updated to BigDecimal
    public BigDecimal getPrice() { return price; }
    public void setPrice(BigDecimal price) { this.price = price; }

    public int getStock() { return stock; }
    public void setStock(int stock) { this.stock = stock; }
}