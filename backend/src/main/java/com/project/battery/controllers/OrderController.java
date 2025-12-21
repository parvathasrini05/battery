package com.project.battery.controllers;

import com.project.battery.models.Order;
import com.project.battery.services.OrderService;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDate; 
import java.util.List;
import java.util.Optional;
import java.util.Map; // Used for report response

@RestController
@RequestMapping("/api/orders")
@CrossOrigin
public class OrderController {

    private final OrderService orderService;

    public OrderController(OrderService orderService) {
        this.orderService = orderService;
    }

    // --- ADMIN ACCESS (Order Viewing/Management) ---

    @GetMapping // ADMIN: Get all orders
    public List<Order> getAllOrders() {
        return orderService.getAllOrders();
    }

    @GetMapping("/{id}") // ADMIN: Get order by ID
    public Optional<Order> getOrderById(@PathVariable Long id) {
        return orderService.getOrderById(id);
    }

    @DeleteMapping("/{id}") // ADMIN: Delete order
    public void deleteOrder(@PathVariable Long id) {
        orderService.deleteOrder(id);
    }
    
    // --- AUTHENTICATED ACCESS (Order Creation) ---
    
    /**
     * Handles order creation. This method triggers the transactional logic in OrderService
     * to calculate the total amount and decrement product stock.
     */
    @PostMapping("/create") // AUTHENTICATED: Place a new order
    public Order createOrder(@RequestBody Order order) {
        return orderService.saveOrder(order); 
    }

    // --- ADMIN REPORTING ENDPOINTS ---

    /**
     * ADMIN: Generates a sales report showing total revenue, order count, and items sold.
     * Example: GET /api/orders/report/sales?startDate=2024-01-01&endDate=2024-01-31
     */
    @GetMapping("/report/sales")
    public Map<String, Object> getSalesReport(
            @RequestParam String startDate,
            @RequestParam String endDate) {
        
        LocalDate start = LocalDate.parse(startDate);
        LocalDate end = LocalDate.parse(endDate);
        return orderService.generateSalesReport(start, end);
    }
 // Add this inside OrderController class
    @GetMapping("/customer/{userId}")
    public List<Order> getOrdersByCustomer(@PathVariable Long userId) {
        return orderService.getOrdersByCustomerId(userId);
    }
    /**
     * ADMIN: Calculates the total quantity sold for a specific product over a period.
     * Example: GET /api/orders/report/demand/1?startDate=2024-01-01&endDate=2024-01-31
     */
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