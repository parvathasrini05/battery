package com.project.battery.controllers;

import com.project.battery.models.Product;
import com.project.battery.services.ProductService;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/products")
@CrossOrigin
public class ProductController {

    private final ProductService productService;

    public ProductController(ProductService productService) {
        this.productService = productService;
    }
    
    // Existing CRUD methods...

    // NEW: Inventory Alert Endpoint (ADMIN ONLY)
    @GetMapping("/low-stock")
    public List<Product> getLowStock(@RequestParam(defaultValue = "10") int threshold) {
        return productService.getLowStockProducts(threshold); 
    }
    
    // NEW: Customer-Facing Catalog Filters (PUBLIC ACCESS)
    @GetMapping("/filter")
    public List<Product> filterProducts(
            @RequestParam(required = false) String type,
            @RequestParam(required = false) String brand,
            @RequestParam(required = false, defaultValue = "0") int minCapacity) {
        
        if (type != null && !type.isEmpty()) {
            return productService.getProductsByType(type);
        } else if (brand != null && !brand.isEmpty()) {
            return productService.getProductsByBrand(brand);
        } else if (minCapacity > 0) {
            return productService.getProductsByMinCapacity(minCapacity);
        } else {
            return productService.getAllProducts(); 
        }
    }
}