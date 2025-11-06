package com.project.battery.services;

import com.project.battery.models.Warranty;
import com.project.battery.repositories.WarrantyRepository;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class WarrantyService {
    private final WarrantyRepository warrantyRepository;

    public WarrantyService(WarrantyRepository warrantyRepository) {
        this.warrantyRepository = warrantyRepository;
    }

    public List<Warranty> getAllWarranties() {
        return warrantyRepository.findAll();
    }

    public Optional<Warranty> getWarrantyById(Long id) {
        return warrantyRepository.findById(id);
    }

    public Warranty saveWarranty(Warranty warranty) {
        return warrantyRepository.save(warranty);
    }

    public void deleteWarranty(Long id) {
        warrantyRepository.deleteById(id);
    }
}
