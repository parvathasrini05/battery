package com.project.battery.controllers;

import com.project.battery.models.Warranty;
import com.project.battery.services.WarrantyService;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/warranties")
@CrossOrigin
public class WarrantyController {

    private final WarrantyService warrantyService;

    public WarrantyController(WarrantyService warrantyService) {
        this.warrantyService = warrantyService;
    }

    @GetMapping
    public List<Warranty> getAllWarranties() {
        return warrantyService.getAllWarranties();
    }

    @GetMapping("/{id}")
    public Optional<Warranty> getWarrantyById(@PathVariable Long id) {
        return warrantyService.getWarrantyById(id);
    }

    // Create warranty for specific product & customer
    @PostMapping("/create/{productId}/{customerId}")
    public Warranty createWarranty(
            @PathVariable Long productId,
            @PathVariable Long customerId,
            @RequestBody Warranty warranty
    ) {
        return warrantyService.createWarranty(productId, customerId, warranty);
    }

    @PutMapping("/{id}")
    public Warranty updateWarranty(@PathVariable Long id, @RequestBody Warranty updatedWarranty) {
        return warrantyService.updateWarranty(id, updatedWarranty);
    }

    @DeleteMapping("/{id}")
    public void deleteWarranty(@PathVariable Long id) {
        warrantyService.deleteWarranty(id);
    }

    // 🔹 New endpoints
    @GetMapping("/customer/{customerId}")
    public List<Warranty> getWarrantiesByCustomer(@PathVariable Long customerId) {
        return warrantyService.getWarrantiesByCustomer(customerId);
    }

    @GetMapping("/product/{productId}")
    public List<Warranty> getWarrantiesByProduct(@PathVariable Long productId) {
        return warrantyService.getWarrantiesByProduct(productId);
    }

    @GetMapping("/expired")
    public List<Warranty> getExpiredWarranties() {
        return warrantyService.getExpiredWarranties();
    }

    @GetMapping("/active")
    public List<Warranty> getActiveWarranties() {
        return warrantyService.getActiveWarranties();
    }
}
