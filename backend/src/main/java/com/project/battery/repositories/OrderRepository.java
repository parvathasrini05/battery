package com.project.battery.repositories;

import com.project.battery.models.Order;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.time.LocalDate;
import java.util.List;

@Repository
public interface OrderRepository extends JpaRepository<Order, Long> { 
	List<Order> findByCustomerId(Long userId);
    // Sales Reports
    List<Order> findByOrderDateBetween(LocalDate startDate, LocalDate endDate);
    
    // Demand Analysis
    List<Order> findByProductIdAndOrderDateBetween(Long productId, LocalDate startDate, LocalDate endDate);
}