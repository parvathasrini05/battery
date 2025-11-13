package com.project.battery.services;

import com.project.battery.models.Customer;
import com.project.battery.models.Product;
import com.project.battery.models.Warranty;
import com.project.battery.repositories.CustomerRepository;
import com.project.battery.repositories.ProductRepository;
import com.project.battery.repositories.WarrantyRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Service
public class WarrantyService {
    private final WarrantyRepository warrantyRepository;
    private final ProductRepository productRepository;
    private final CustomerRepository customerRepository;

    public WarrantyService(WarrantyRepository warrantyRepository, ProductRepository productRepository, CustomerRepository customerRepository) {
        this.warrantyRepository = warrantyRepository;
        this.productRepository = productRepository;
        this.customerRepository = customerRepository;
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

    public Warranty createWarranty(Long productId, Long customerId, Warranty warranty) {
        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new RuntimeException("Product not found"));
        Customer customer = customerRepository.findById(customerId)
                .orElseThrow(() -> new RuntimeException("Customer not found"));

        warranty.setProduct(product);
        warranty.setCustomer(customer);
        return warrantyRepository.save(warranty);
    }

    public Warranty updateWarranty(Long id, Warranty updatedWarranty) {
        return warrantyRepository.findById(id).map(warranty -> {
            warranty.setSerialNumber(updatedWarranty.getSerialNumber());
            warranty.setWarrantyStart(updatedWarranty.getWarrantyStart());
            warranty.setWarrantyEnd(updatedWarranty.getWarrantyEnd());
            return warrantyRepository.save(warranty);
        }).orElseThrow(() -> new RuntimeException("Warranty not found"));
    }

    public void deleteWarranty(Long id) {
        warrantyRepository.deleteById(id);
    }

    // 🔹 New methods
    public List<Warranty> getWarrantiesByCustomer(Long customerId) {
        return warrantyRepository.findByCustomerId(customerId);
    }

    public List<Warranty> getWarrantiesByProduct(Long productId) {
        return warrantyRepository.findByProductId(productId);
    }

    public List<Warranty> getExpiredWarranties() {
        return warrantyRepository.findByWarrantyEndBefore(LocalDate.now());
    }

    public List<Warranty> getActiveWarranties() {
        return warrantyRepository.findByWarrantyEndAfter(LocalDate.now());
    }
}
