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

    // --- PUBLIC ACCESS (Product Catalog) ---

    @GetMapping // PUBLIC: Get all products (The main catalog)
    public List<Product> getAllProducts() {
        return productService.getAllProducts();
    }

    @GetMapping("/{id}") // PUBLIC: Get product by ID
    public Optional<Product> getProductById(@PathVariable Long id) {
        return productService.getProductById(id);
    }
    
    /**
     * PUBLIC: Filters the catalog by type, brand, or minimum capacity.
     * Example: GET /api/products/filter?type=Inverter&minCapacity=100
     */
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

    // --- ADMIN ACCESS (Inventory Management) ---

    @PostMapping // ADMIN: Create a new product
    public Product createProduct(@RequestBody Product product) {
        return productService.saveProduct(product);
    }
    
    @PutMapping("/{id}") // ADMIN: Update product/stock details
    public Product updateProduct(@PathVariable Long id, @RequestBody Product product) {
        return productService.saveProduct(product); // Reusing save for update capability
    }

    @DeleteMapping("/{id}") // ADMIN: Delete product
    public void deleteProduct(@PathVariable Long id) {
        productService.deleteProduct(id);
    }
    
    // --- ADMIN REPORTING ENDPOINT ---
    
    /**
     * ADMIN: Retrieves products with stock quantity below the specified threshold.
     * Example: GET /api/products/low-stock?threshold=5
     */
    @GetMapping("/low-stock")
    public List<Product> getLowStock(@RequestParam(defaultValue = "10") int threshold) {
        return productService.getLowStockProducts(threshold); 
    }
}