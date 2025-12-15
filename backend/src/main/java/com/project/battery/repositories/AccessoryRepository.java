package com.project.battery.repositories;

import com.project.battery.models.Accessory;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface AccessoryRepository extends JpaRepository<Accessory, Long> {
    
    // Custom query for low-stock alert, similar to ProductController
    List<Accessory> findByStockQuantityLessThan(int threshold);
}