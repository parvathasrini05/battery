package com.project.battery.repositories;

import com.project.battery.models.Product;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface ProductRepository extends JpaRepository<Product, Long> {
	Optional<Product> findByName(String name);

    
    // Inventory Alerts
    List<Product> findByStockLessThanEqual(int threshold);

    // Catalog Filters
    List<Product> findByType(String type);
    List<Product> findByBrand(String brand);
    List<Product> findByCapacityAhGreaterThanEqual(int minCapacity);
}