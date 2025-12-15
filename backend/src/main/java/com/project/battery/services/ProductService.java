package com.project.battery.services;

import com.project.battery.models.Product;
import com.project.battery.repositories.ProductRepository;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;
import java.math.BigDecimal; // Import for price precision

@Service
public class ProductService {
    private final ProductRepository productRepository;

    public ProductService(ProductRepository productRepository) {
        this.productRepository = productRepository;
    }

    public List<Product> getAllProducts() { return productRepository.findAll(); }
    public Optional<Product> getProductById(Long id) { return productRepository.findById(id); }
    public Product saveProduct(Product product) { return productRepository.save(product); }
    public void deleteProduct(Long id) { productRepository.deleteById(id); }

    /**
     * Retrieves products below a specified stock level for alerts.
     */
    public List<Product> getLowStockProducts(int threshold) {
        return productRepository.findByStockLessThanEqual(threshold);
    }
    
    // Catalog Filtering Methods
    public List<Product> getProductsByType(String type) {
        return productRepository.findByType(type);
    }
    
    public List<Product> getProductsByBrand(String brand) {
        return productRepository.findByBrand(brand);
    }
    
    public List<Product> getProductsByMinCapacity(int minCapacity) {
        return productRepository.findByCapacityAhGreaterThanEqual(minCapacity);
    }
}