package com.project.battery.services;

import com.project.battery.models.Order;
import com.project.battery.models.Product;
import com.project.battery.repositories.OrderRepository;
import com.project.battery.repositories.ProductRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;
import java.util.Map; // For returning report map

@Service
public class OrderService {
    private final OrderRepository orderRepository;
    private final ProductRepository productRepository;

    public OrderService(OrderRepository orderRepository, ProductRepository productRepository) {
        this.orderRepository = orderRepository;
        this.productRepository = productRepository;
    }

    public List<Order> getAllOrders() { return orderRepository.findAll(); }
    public Optional<Order> getOrderById(Long id) { return orderRepository.findById(id); }

    // Existing MODIFIED: Transactional logic for stock decrement and calculation
    @Transactional
    public Order saveOrder(Order order) {
        Product product = productRepository.findById(order.getProduct().getId())
                .orElseThrow(() -> new RuntimeException("Product not found or invalid ID: " + order.getProduct().getId()));

        int quantity = order.getQuantity();

        if (product.getStock() < quantity) {
            throw new RuntimeException("Insufficient stock for product: " + product.getName() + ". Available: " + product.getStock());
        }

        BigDecimal itemPrice = product.getPrice();
        BigDecimal totalAmount = itemPrice.multiply(BigDecimal.valueOf(quantity));
        
        order.setTotalAmount(totalAmount);
        order.setOrderStatus("PENDING");
        
        product.setStock(product.getStock() - quantity);
        productRepository.save(product);

        return orderRepository.save(order);
    }

    public void deleteOrder(Long id) { orderRepository.deleteById(id); }
    
    // NEW: Sales Report Generation
    public Map<String, Object> generateSalesReport(LocalDate startDate, LocalDate endDate) {
        List<Order> sales = orderRepository.findByOrderDateBetween(startDate, endDate);
        
        BigDecimal totalRevenue = sales.stream()
            .map(Order::getTotalAmount)
            .reduce(BigDecimal.ZERO, BigDecimal::add);
            
        long totalItemsSold = sales.stream()
            .mapToLong(Order::getQuantity)
            .sum();

        return Map.of(
            "startDate", startDate.toString(),
            "endDate", endDate.toString(),
            "totalRevenue", totalRevenue.toString(),
            "totalOrders", sales.size(),
            "totalItemsSold", totalItemsSold
        );
    }
    
    // NEW: Product Demand Calculation
    public long calculateProductDemand(Long productId, LocalDate startDate, LocalDate endDate) {
        List<Order> orders = orderRepository.findByProductIdAndOrderDateBetween(productId, startDate, endDate);
        
        return orders.stream()
            .mapToLong(Order::getQuantity)
            .sum();
    }
}