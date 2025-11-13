package com.project.battery.repositories;

import com.project.battery.models.Claim;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ClaimRepository extends JpaRepository<Claim, Long> {
    List<Claim> findByCustomerId(Long customerId);
    List<Claim> findByProductId(Long productId);
    List<Claim> findByWarrantyId(Long warrantyId);
    List<Claim> findByStatus(String status);
}
