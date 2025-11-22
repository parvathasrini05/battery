package com.project.battery.models;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDate;
import java.math.BigDecimal; // For totalAmount

@Entity
@Data
@Table(name = "orders")
public class Order {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "customer_id", referencedColumnName = "id", nullable = false)
    private Customer customer;

    @ManyToOne
    @JoinColumn(name = "product_id", referencedColumnName = "id", nullable = false)
    private Product product;

    private int quantity;
    private LocalDate orderDate;

    private BigDecimal totalAmount; // NEW: For Invoice & Billing
    private String orderStatus; // NEW: PENDING, SHIPPED, DELIVERED, CANCELED
}