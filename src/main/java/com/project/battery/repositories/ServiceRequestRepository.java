package com.project.battery.repositories;
import java.util.List;
import com.project.battery.models.ServiceRequest;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface ServiceRequestRepository extends JpaRepository<ServiceRequest, Long> {
	// Finds requests that are still in a status requiring action (e.g., "PENDING" or "IN_PROGRESS")
    List<ServiceRequest> findByStatusIn(List<String> statuses);
}
