package com.project.battery.repositories;

import com.project.battery.models.Warranty;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDate;
import java.util.List;

public interface WarrantyRepository extends JpaRepository<Warranty, Long> {
    Warranty findBySerialNumber(String serialNumber);

    // 🔹 New methods
    List<Warranty> findByCustomerId(Long customerId);
    List<Warranty> findByProductId(Long productId);
    List<Warranty> findByWarrantyEndBefore(LocalDate date);   // expired
    List<Warranty> findByWarrantyEndAfter(LocalDate date);    // active
}
