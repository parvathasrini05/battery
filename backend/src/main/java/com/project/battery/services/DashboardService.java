package com.project.battery.services;

import com.project.battery.models.DashboardDTO; // Updated import
import com.project.battery.models.Order;
import com.project.battery.repositories.*;
import org.springframework.stereotype.Service;
import java.math.BigDecimal;
import java.util.List;

@Service
public class DashboardService {

    private final ProductRepository productRepository;
    private final ServiceRequestRepository serviceRepository;
    private final CustomerRepository customerRepository;
    private final OrderRepository orderRepository;
    private final WarrantyRepository warrantyRepository;

    public DashboardService(ProductRepository productRepository, 
                            ServiceRequestRepository serviceRepository, 
                            CustomerRepository customerRepository, 
                            OrderRepository orderRepository, 
                            WarrantyRepository warrantyRepository) {
        this.productRepository = productRepository;
        this.serviceRepository = serviceRepository;
        this.customerRepository = customerRepository;
        this.orderRepository = orderRepository;
        this.warrantyRepository = warrantyRepository;
    }

    public DashboardDTO getAdminStats() {
        // 1. Count Low Stock (Threshold = 10)
        long lowStock = productRepository.findByStockLessThanEqual(10).size();

        // 2. Count Pending Services
        long pendingServices = serviceRepository.countByStatus("PENDING");

        // 3. Count Total Customers
        long totalCustomers = customerRepository.count();

        // 4. Count Active Warranties
        long activeWarranties = warrantyRepository.count();

        // 5. Calculate Total Revenue
        List<Order> allOrders = orderRepository.findAll();
        BigDecimal revenue = allOrders.stream()
                .map(Order::getTotalAmount)
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        // Return the renamed DTO
        return new DashboardDTO(
            totalCustomers,
            pendingServices,
            lowStock,
            activeWarranties,
            revenue,
            (long) allOrders.size()
        );
    }
}