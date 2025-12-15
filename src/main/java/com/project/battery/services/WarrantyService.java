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
    public Warranty createWarranty(Long productId, Long customerId, Warranty warranty) {
        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new RuntimeException("Product not found"));
        Customer customer = customerRepository.findById(customerId)
                .orElseThrow(() -> new RuntimeException("Customer not found"));

        warranty.setProduct(product);
        warranty.setCustomer(customer);
        
        // Auto-set start date if missing
        if (warranty.getWarrantyStart() == null) {
             warranty.setWarrantyStart(LocalDate.now());
        }
        
        // Auto-calculate end date if product warranty duration is available
        if (product.getWarrantyMonths() != null && warranty.getWarrantyEnd() == null) {
            LocalDate endDate = warranty.getWarrantyStart().plusMonths(product.getWarrantyMonths());
            warranty.setWarrantyEnd(endDate);
            warranty.setProductName(product.getName());
        }
        
        return warrantyRepository.save(warranty);
    }

    public Warranty updateWarranty(Long id, Warranty updatedWarranty) {
        return warrantyRepository.findById(id).map(warranty -> {
            warranty.setSerialNumber(updatedWarranty.getSerialNumber());
            warranty.setWarrantyStart(updatedWarranty.getWarrantyStart());
            warranty.setWarrantyEnd(updatedWarranty.getWarrantyEnd());
            
            // You can add logic here to update customer/product if they are mutable
            
            return warrantyRepository.save(warranty);
        }).orElseThrow(() -> new RuntimeException("Warranty not found"));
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