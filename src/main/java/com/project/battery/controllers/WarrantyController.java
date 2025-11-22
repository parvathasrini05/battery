package com.project.battery.controllers;

import com.project.battery.services.WarrantyService;
import org.springframework.web.bind.annotation.*;
import java.util.Map; 

@RestController
@RequestMapping("/api/warranties")
@CrossOrigin
public class WarrantyController {

    private final WarrantyService warrantyService;

    public WarrantyController(WarrantyService warrantyService) {
        this.warrantyService = warrantyService;
    }

    // Existing CRUD methods...

    // ✅ NEW Public Endpoint for Warranty Checker
    @GetMapping("/check")
    public Map<String, Object> checkWarrantyStatus(
            @RequestParam String serialNumber,
            @RequestParam String customerPhone) {
        
        return warrantyService.checkWarranty(serialNumber, customerPhone);
    }
    
    // Existing customer/product search methods...
}