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

    @PostMapping
    public Warranty createWarranty(@RequestBody Warranty warranty) {
        return warrantyService.saveWarranty(warranty);
    }

    @DeleteMapping("/{id}")
    public void deleteWarranty(@PathVariable Long id) {
        warrantyService.deleteWarranty(id);
    }
}
