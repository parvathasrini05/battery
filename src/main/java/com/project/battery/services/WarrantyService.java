package com.project.battery.services;

import com.project.battery.models.Warranty;
import com.project.battery.repositories.WarrantyRepository;
import org.springframework.stereotype.Service;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;
import java.util.Map; 

@Service
public class WarrantyService {
    private final WarrantyRepository warrantyRepository;
    // ... other repositories (e.g., CustomerRepository, ProductRepository) should be here if needed for other methods ...

    public WarrantyService(WarrantyRepository warrantyRepository) {
        this.warrantyRepository = warrantyRepository;
    }

    // Existing methods (getAllWarranties, etc.) ...

    /**
     * Checks the warranty status for the public-facing API.
     */
    public Map<String, Object> checkWarranty(String serialNumber, String customerPhone) {
        
        // Note: This relies on the new method in WarrantyRepository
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
    
    // ... rest of the service methods ...
}