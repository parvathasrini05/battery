package com.project.battery.controllers;

import com.project.battery.models.Claim;
import com.project.battery.services.ClaimService;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/claims")
@CrossOrigin
public class ClaimController {

    private final ClaimService claimService;

    public ClaimController(ClaimService claimService) {
        this.claimService = claimService;
    }

    @GetMapping
    public List<Claim> getAllClaims() {
        return claimService.getAllClaims();
    }

    @GetMapping("/{id}")
    public Optional<Claim> getClaimById(@PathVariable Long id) {
        return claimService.getClaimById(id);
    }

    @PostMapping("/create/{customerId}/{productId}/{warrantyId}")
    public Claim createClaim(@PathVariable Long customerId,
                             @PathVariable Long productId,
                             @PathVariable Long warrantyId,
                             @RequestBody Claim claim) {
        return claimService.createClaim(customerId, productId, warrantyId, claim);
    }

    @PutMapping("/update/{id}")
    public Claim updateClaimStatus(@PathVariable Long id,
                                   @RequestParam String status,
                                   @RequestParam(required = false) String remarks) {
        return claimService.updateClaimStatus(id, status, remarks);
    }

    @DeleteMapping("/{id}")
    public void deleteClaim(@PathVariable Long id) {
        claimService.deleteClaim(id);
    }

    @GetMapping("/customer/{customerId}")
    public List<Claim> getClaimsByCustomer(@PathVariable Long customerId) {
        return claimService.getClaimsByCustomer(customerId);
    }

    @GetMapping("/product/{productId}")
    public List<Claim> getClaimsByProduct(@PathVariable Long productId) {
        return claimService.getClaimsByProduct(productId);
    }

    @GetMapping("/warranty/{warrantyId}")
    public List<Claim> getClaimsByWarranty(@PathVariable Long warrantyId) {
        return claimService.getClaimsByWarranty(warrantyId);
    }

    @GetMapping("/status/{status}")
    public List<Claim> getClaimsByStatus(@PathVariable String status) {
        return claimService.getClaimsByStatus(status.toUpperCase());
    }
}
