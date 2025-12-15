package com.project.battery.services;

import com.project.battery.models.Warranty;
import com.project.battery.models.ServiceRequest;
import com.project.battery.repositories.WarrantyRepository;
import com.project.battery.repositories.ServiceRequestRepository;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;
import java.time.LocalDate;
import java.util.List;

@Service
public class NotificationService {
    
    private final WarrantyRepository warrantyRepository;
    private final ServiceRequestRepository serviceRequestRepository;
    
    // Injecting the required repositories
    public NotificationService(WarrantyRepository warrantyRepository, ServiceRequestRepository serviceRequestRepository) {
        this.warrantyRepository = warrantyRepository;
        this.serviceRequestRepository = serviceRequestRepository;
    }

    // --- TASK 1: CHECK WARRANTY EXPIRY ---
    
    /**
     * Scheduled to run every day at 9:00 AM (0 0 9 * * *).
     * Checks for warranties expiring within the next 30 days.
     */
    @Scheduled(cron = "0 0 9 * * *")
    public void sendWarrantyExpiryReminders() {
        // Define the date range: Today to 30 days from now
        LocalDate today = LocalDate.now();
        LocalDate thirtyDaysLater = today.plusDays(30);

        // NOTE: Assumes findByWarrantyEndBetween is implemented in WarrantyRepository
        List<Warranty> expiringWarranties = warrantyRepository.findByWarrantyEndBetween(today, thirtyDaysLater); 

        if (expiringWarranties.isEmpty()) {
            System.out.println("SCHEDULER: No warranties expiring in the next 30 days.");
            return;
        }

        System.out.println("SCHEDULER: Found " + expiringWarranties.size() + " warranties due for reminder.");

        // TODO: Implement actual notification logic here
        for (Warranty warranty : expiringWarranties) {
            
            // FIX: Changed .getFirstName() to .getName() to match the other call.
            System.out.println("--- REMINDER ---");
            System.out.println("Sending reminder for Warranty ID: " + warranty.getId());
            System.out.println("Customer: " + warranty.getCustomer().getName() + ", Expires: " + warranty.getWarrantyEnd());
            System.out.println("----------------");
        }
    }

    // --- TASK 2: FOLLOW UP ON PENDING SERVICE REQUESTS ---

    /**
     * Scheduled to run every day at 9:15 AM (0 15 9 * * *).
     * Checks for any service requests that are still PENDING or IN_PROGRESS.
     */
    @Scheduled(cron = "0 15 9 * * *")
    public void sendServiceFollowUpReminders() {
        List<String> pendingStatuses = List.of("PENDING", "IN_PROGRESS", "AWAITING_PARTS");

        // NOTE: Assumes findByStatusIn is implemented in ServiceRequestRepository
        List<ServiceRequest> openRequests = serviceRequestRepository.findByStatusIn(pendingStatuses); 

        if (openRequests.isEmpty()) {
            System.out.println("SCHEDULER: No open service requests found.");
            return;
        }

        System.out.println("SCHEDULER: Found " + openRequests.size() + " open service requests requiring follow-up.");

        // TODO: Implement actual internal staff notification/alert logic here
        for (ServiceRequest request : openRequests) {
            // Example Placeholder Logic:
            System.out.println("--- STAFF ALERT ---");
            System.out.println("Service Request ID: " + request.getId() + " is still " + request.getStatus());
            System.out.println("Request Type: " + request.getRequestType() + ", Customer: " + request.getCustomer().getName()); // getName() is correct here
            System.out.println("-------------------");
        }
    }
}