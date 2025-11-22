
package com.project.battery.services;

import com.project.battery.models.Warranty;
import com.project.battery.repositories.WarrantyRepository;
// ... other imports ...
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;
import java.util.Map; // 💡 Import for returning the result map

@Service
public class WarrantyService {
    private final WarrantyRepository warrantyRepository;
    // ... other repositories ...

    // Constructor remains the same...

    // Existing methods...

    /**
     * Checks the warranty status for the public-facing API.
     * @return A Map containing the status, expiry date, and a message.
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
    
    // ... rest of the service methods ...
}