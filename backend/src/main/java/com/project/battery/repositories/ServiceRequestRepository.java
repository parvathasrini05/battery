package com.project.battery.repositories;

import com.project.battery.models.ServiceRequest;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface ServiceRequestRepository extends JpaRepository<ServiceRequest, Long> {

    // 1. Existing method: Finds requests by a list of statuses (e.g., PENDING, IN_PROGRESS)
    List<ServiceRequest> findByStatusIn(List<String> statuses);

    // 2. Dashboard Tool: Count only the PENDING requests to show as a badge for the Admin
    long countByStatus(String status);

    // 3. History Tool: Find all service history for a specific customer
    List<ServiceRequest> findByCustomerIdOrderByRequestDateDesc(Long customerId);

    // 4. Reporting Tool: Find requests of a specific type (e.g., all "Refill" requests)
    List<ServiceRequest> findByRequestType(String requestType);
}