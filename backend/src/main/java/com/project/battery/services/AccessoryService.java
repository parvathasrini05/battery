package com.project.battery.services;

import com.project.battery.models.Accessory;
import com.project.battery.repositories.AccessoryRepository;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class AccessoryService {
    
    private final AccessoryRepository accessoryRepository;

    public AccessoryService(AccessoryRepository accessoryRepository) {
        this.accessoryRepository = accessoryRepository;
    }

    // CRUD: Add/Update/Remove
    public Accessory saveAccessory(Accessory accessory) {
        return accessoryRepository.save(accessory);
    }

    public List<Accessory> getAllAccessories() {
        return accessoryRepository.findAll();
    }
    
    public Optional<Accessory> getAccessoryById(Long id) {
        return accessoryRepository.findById(id);
    }
    
    public void deleteAccessory(Long id) {
        accessoryRepository.deleteById(id);
    }

    // Reporting: Low-stock Alert Logic
    public List<Accessory> getLowStockAccessories(int threshold) {
        return accessoryRepository.findByStockQuantityLessThan(threshold);
    }
}