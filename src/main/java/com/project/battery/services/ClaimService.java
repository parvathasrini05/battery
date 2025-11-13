package com.project.battery.services;

import com.project.battery.models.Claim;
import com.project.battery.models.Customer;
import com.project.battery.models.Product;
import com.project.battery.models.Warranty;
import com.project.battery.repositories.ClaimRepository;
import com.project.battery.repositories.CustomerRepository;
import com.project.battery.repositories.ProductRepository;
import com.project.battery.repositories.WarrantyRepository;

import com.project.battery.repositories.*;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Service
public class ClaimService {

    private final ClaimRepository claimRepository;
    private final CustomerRepository customerRepository;
    private final ProductRepository productRepository;
    private final WarrantyRepository warrantyRepository;

    public ClaimService(ClaimRepository claimRepository, CustomerRepository customerRepository,
                        ProductRepository productRepository, WarrantyRepository warrantyRepository) {
        this.claimRepository = claimRepository;
        this.customerRepository = customerRepository;
        this.productRepository = productRepository;
        this.warrantyRepository = warrantyRepository;
    }

    public List<Claim> getAllClaims() {
        return claimRepository.findAll();
    }

    public Optional<Claim> getClaimById(Long id) {
        return claimRepository.findById(id);
    }

    public Claim createClaim(Long customerId, Long productId, Long warrantyId, Claim claim) {
        Customer customer = customerRepository.findById(customerId)
                .orElseThrow(() -> new RuntimeException("Customer not found"));
        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new RuntimeException("Product not found"));
        Warranty warranty = warrantyRepository.findById(warrantyId)
                .orElseThrow(() -> new RuntimeException("Warranty not found"));

        claim.setCustomer(customer);
        claim.setProduct(product);
        claim.setWarranty(warranty);
        claim.setClaimDate(LocalDate.now());
        claim.setStatus("PENDING");

        return claimRepository.save(claim);
    }

    public Claim updateClaimStatus(Long id, String status, String remarks) {
        Claim claim = claimRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Claim not found"));
        claim.setStatus(status);
        claim.setRemarks(remarks);
        if (status.equalsIgnoreCase("COMPLETED") || status.equalsIgnoreCase("REJECTED")) {
            claim.setResolvedDate(LocalDate.now());
        }
        return claimRepository.save(claim);
    }

    public void deleteClaim(Long id) {
        claimRepository.deleteById(id);
    }

    public List<Claim> getClaimsByCustomer(Long customerId) {
        return claimRepository.findByCustomerId(customerId);
    }

    public List<Claim> getClaimsByProduct(Long productId) {
        return claimRepository.findByProductId(productId);
    }

    public List<Claim> getClaimsByWarranty(Long warrantyId) {
        return claimRepository.findByWarrantyId(warrantyId);
    }

    public List<Claim> getClaimsByStatus(String status) {
        return claimRepository.findByStatus(status);
    }
}
