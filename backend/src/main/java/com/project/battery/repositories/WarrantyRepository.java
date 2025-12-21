package com.project.battery.repositories;

import com.project.battery.models.Warranty;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional; // 💡 Use Optional for single result

public interface WarrantyRepository extends JpaRepository<Warranty, Long> {
    
    // Existing methods...
    
    // 💡 NEW Method for Warranty Checker
    Optional<Warranty> findBySerialNumberAndCustomerPhone(String serialNumber, String phone);

    List<Warranty> findByCustomerId(Long customerId);
    List<Warranty> findByProductId(Long productId);
    List<Warranty> findByWarrantyEndBefore(LocalDate date);   
    List<Warranty> findByWarrantyEndAfter(LocalDate date);    
 // Finds warranties expiring within the next 30 days
    List<Warranty> findByWarrantyEndBetween(LocalDate startDate, LocalDate endDate);
    List<Warranty> findByCustomerUserId(Long userId);
}