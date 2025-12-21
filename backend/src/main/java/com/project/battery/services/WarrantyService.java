package com.project.battery.services;

import com.project.battery.models.Customer;
import com.project.battery.models.Product;
import com.project.battery.models.Warranty;
import com.project.battery.repositories.CustomerRepository;
import com.project.battery.repositories.ProductRepository;
import com.project.battery.repositories.WarrantyRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional; 
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;
import java.util.Map;

@Service
public class WarrantyService {
    
    private final WarrantyRepository warrantyRepository;
    private final ProductRepository productRepository;
    private final CustomerRepository customerRepository;

    // Correct Constructor: Injects all required repositories
    public WarrantyService(WarrantyRepository warrantyRepository, ProductRepository productRepository, CustomerRepository customerRepository) {
        this.warrantyRepository = warrantyRepository;
        this.productRepository = productRepository;
        this.customerRepository = customerRepository;
    }

    // --- ADMIN ACCESS: CRUD Operations ---

    public List<Warranty> getAllWarranties() {
        return warrantyRepository.findAll();
    }

    public Optional<Warranty> getWarrantyById(Long id) {
        return warrantyRepository.findById(id);
    }

    @Transactional
    public Warranty createWarrantyByName(String productName, String username, String serialNumber, String startDate) {
        // 1. Resolve Product by Name
        Product product = productRepository.findByName(productName)
                .orElseThrow(() -> new RuntimeException("Product not found: " + productName));

        // 2. Resolve Customer by Username
        Customer customer = customerRepository.findByUserUsername(username)
                .orElseThrow(() -> new RuntimeException("Customer not found: " + username));

        // 3. Initialize and Map Warranty details
        Warranty warranty = new Warranty();
        warranty.setProduct(product);
        warranty.setCustomer(customer);
        warranty.setSerialNumber(serialNumber);
        warranty.setWarrantyStart(LocalDate.parse(startDate));
        
        // 4. Set auto-calculated fields
        if (product.getWarrantyMonths() != null) {
            warranty.setWarrantyEnd(warranty.getWarrantyStart().plusMonths(product.getWarrantyMonths()));
            warranty.setProductName(product.getName());
        }

        return warrantyRepository.save(warranty);
    }
    @Transactional
    public Warranty updateWarranty(Long id, Warranty updatedWarranty) {
        return warrantyRepository.findById(id).map(warranty -> {
            warranty.setSerialNumber(updatedWarranty.getSerialNumber());
            warranty.setWarrantyStart(updatedWarranty.getWarrantyStart());
            warranty.setWarrantyEnd(updatedWarranty.getWarrantyEnd());
            // Add any other specific fields that need updating
            return warrantyRepository.save(warranty);
        }).orElseThrow(() -> new RuntimeException("Warranty not found with id: " + id));
    }

    public void deleteWarranty(Long id) {
        warrantyRepository.deleteById(id);
    }

    // --- ADMIN ACCESS: Reporting Methods ---

    public List<Warranty> getExpiredWarranties() {
        return warrantyRepository.findByWarrantyEndBefore(LocalDate.now());
    }

    public List<Warranty> getActiveWarranties() {
        return warrantyRepository.findByWarrantyEndAfter(LocalDate.now());
    }
    
    // --- PUBLIC ACCESS: Warranty Checker Logic ---
    public List<Warranty> getWarrantiesByUserId(Long userId) {
        // This fetches all warranties linked to the user's customer profile
        return warrantyRepository.findByCustomerUserId(userId);
    }
    /**
     * Checks the warranty status for the public-facing API using serial number and phone number.
     * Requires findBySerialNumberAndCustomerPhone in WarrantyRepository.
     */
    public Map<String, Object> checkWarranty(String serialNumber, String customerPhone) {
        
        Optional<Warranty> warrantyOpt = warrantyRepository.findBySerialNumberAndCustomerPhone(serialNumber, customerPhone);
        
        if (warrantyOpt.isEmpty()) {
            return Map.of(
                "status", "NOT_FOUND",
                "message", "No matching warranty found for the given details."
            );
        }
        
        Warranty warranty = warrantyOpt.get();
        LocalDate today = LocalDate.now();
        LocalDate expiryDate = warranty.getWarrantyEnd();

        String status;
        String message;

        if (expiryDate.isBefore(today)) {
            status = "EXPIRED";
            message = "Warranty expired on " + expiryDate;
        } else {
            status = "ACTIVE";
            message = "Warranty is active until " + expiryDate;
        }

        return Map.of(
            "status", status,
            "expiryDate", expiryDate.toString(),
            "message", message
        );
    }
}