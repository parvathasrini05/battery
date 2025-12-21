package com.project.battery.controllers;

import com.project.battery.models.Warranty;
import com.project.battery.services.WarrantyService;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Optional;
import java.util.Map; 
import org.springframework.http.ResponseEntity; // ✅ Fixes Line 21 & 25
// Used for the public checkWarranty response

@RestController
@RequestMapping("/api/warranties")
@CrossOrigin
public class WarrantyController {

    private final WarrantyService warrantyService;

    public WarrantyController(WarrantyService warrantyService) {
        this.warrantyService = warrantyService;
    }
    @GetMapping("/my-warranties/{userId}")
    public ResponseEntity<List<Warranty>> getMyWarranties(@PathVariable Long userId) {
        // 1. Find all warranties for the User ID
        // 2. Return them to the React component above
        List<Warranty> list = warrantyService.getWarrantiesByUserId(userId);
        return ResponseEntity.ok(list);
    }

    // --- ADMIN ACCESS (CRUD Operations) ---

    @GetMapping // ADMIN: Get all warranties
    public List<Warranty> getAllWarranties() {
        return warrantyService.getAllWarranties();
    }

    @GetMapping("/{id}") // ADMIN: Get warranty by ID
    public Optional<Warranty> getWarrantyById(@PathVariable Long id) {
        return warrantyService.getWarrantyById(id);
    }

    // ADMIN: Create warranty for specific product & customer
    @PostMapping("/create-by-name")
    public Warranty createWarrantyByName(@RequestBody Map<String, String> request) {
        String productName = request.get("productName");
        String customerName = request.get("customerName");
        String serialNumber = request.get("serialNumber");
        String startDate = request.get("warrantyStart");

        // This calls a new service method to resolve names to entities
        return warrantyService.createWarrantyByName(productName, customerName, serialNumber, startDate);
    }

    @PutMapping("/{id}")
    public Warranty updateWarranty(@PathVariable Long id, @RequestBody Warranty updatedWarranty) {
        return warrantyService.updateWarranty(id, updatedWarranty);
    }

    @DeleteMapping("/{id}") // ADMIN: Delete warranty
    public void deleteWarranty(@PathVariable Long id) {
        warrantyService.deleteWarranty(id);
    }
    
    // --- ADMIN REPORTING ENDPOINTS ---

    @GetMapping("/expired") // ADMIN: Get expired warranties
    public List<Warranty> getExpiredWarranties() {
        return warrantyService.getExpiredWarranties();
    }

    @GetMapping("/active") // ADMIN: Get active warranties
    public List<Warranty> getActiveWarranties() {
        return warrantyService.getActiveWarranties();
    }

    // --- PUBLIC ACCESS (Warranty Checker) ---

    /**
     * Public endpoint for customers to check warranty status using serial number and phone number.
     * Accessible without authentication (as configured in SecurityConfig).
     */
    @GetMapping("/check")
    public Map<String, Object> checkWarrantyStatus(
            @RequestParam String serialNumber,
            @RequestParam String customerPhone) {
        
        return warrantyService.checkWarranty(serialNumber, customerPhone);
    }
}