package com.project.battery.controllers;

import com.project.battery.models.Accessory;
import com.project.battery.services.AccessoryService;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/accessories")
@CrossOrigin
public class AccessoryController {

    private final AccessoryService accessoryService;

    public AccessoryController(AccessoryService accessoryService) {
        this.accessoryService = accessoryService;
    }

    // --- ADMIN ACCESS (CRUD Operations) ---

    // ADMIN: Create a new accessory
    @PostMapping
    public Accessory createAccessory(@RequestBody Accessory accessory) {
        return accessoryService.saveAccessory(accessory);
    }

    // ADMIN: Get all accessories (Inventory List)
    @GetMapping
    public List<Accessory> getAllAccessories() {
        return accessoryService.getAllAccessories();
    }
    
    // ADMIN: Get accessory by ID
    @GetMapping("/{id}")
    public Optional<Accessory> getAccessoryById(@PathVariable Long id) {
        return accessoryService.getAccessoryById(id);
    }

    // ADMIN: Update accessory details/stock
    @PutMapping("/{id}")
    public Accessory updateAccessory(@PathVariable Long id, @RequestBody Accessory accessory) {
        // Implementation in Service should handle update logic
        return accessoryService.saveAccessory(accessory); 
    }

    // ADMIN: Delete accessory
    @DeleteMapping("/{id}")
    public void deleteAccessory(@PathVariable Long id) {
        accessoryService.deleteAccessory(id);
    }

    // --- ADMIN REPORTING ENDPOINT ---
    
    // ADMIN: Retrieves accessories with stock quantity below the specified threshold.
    @GetMapping("/low-stock")
    public List<Accessory> getLowStock(@RequestParam(defaultValue = "5") int threshold) {
        return accessoryService.getLowStockAccessories(threshold);
    }
}