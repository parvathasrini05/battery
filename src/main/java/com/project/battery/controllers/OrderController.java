package com.project.battery.controllers;

import com.project.battery.models.Order;
import com.project.battery.services.OrderService;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDate; 
import java.util.List;
import java.util.Optional;
import java.util.Map; 

@RestController
@RequestMapping("/api/orders")
@CrossOrigin
public class OrderController {

    private final OrderService orderService;

    public OrderController(OrderService orderService) {
        this.orderService = orderService;
    }

    // Existing CRUD and creation methods...

    // NEW: Sales Report Endpoint (ADMIN ONLY)
    @GetMapping("/report/sales")
    public Map<String, Object> getSalesReport(
            @RequestParam String startDate,
            @RequestParam String endDate) {
        
        LocalDate start = LocalDate.parse(startDate);
        LocalDate end = LocalDate.parse(endDate);
        return orderService.generateSalesReport(start, end);
    }
    
    // NEW: Product Demand Analysis Endpoint (ADMIN ONLY)
    @GetMapping("/report/demand/{productId}")
    public Map<String, Object> getProductDemand(
            @PathVariable Long productId,
            @RequestParam String startDate,
            @RequestParam String endDate) {

        LocalDate start = LocalDate.parse(startDate);
        LocalDate end = LocalDate.parse(endDate);
        long demand = orderService.calculateProductDemand(productId, start, end);

        return Map.of(
            "productId", productId,
            "startDate", startDate,
            "endDate", endDate,
            "quantitySold", demand
        );
    }
}