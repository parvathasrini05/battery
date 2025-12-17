package com.project.battery.services;

import com.project.battery.models.Warranty;
import com.project.battery.models.ServiceRequest;
import com.project.battery.repositories.WarrantyRepository;
import com.project.battery.repositories.ServiceRequestRepository;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@Service
public class NotificationService {

    private final WarrantyRepository warrantyRepository;
    private final ServiceRequestRepository serviceRequestRepository;
    private final JavaMailSender mailSender; // ✅ Added for real email sending

    public NotificationService(WarrantyRepository warrantyRepository, 
                               ServiceRequestRepository serviceRequestRepository,
                               JavaMailSender mailSender) {
        this.warrantyRepository = warrantyRepository;
        this.serviceRequestRepository = serviceRequestRepository;
        this.mailSender = mailSender;
    }

    /**
     * ✅ TASK 1: CHECK WARRANTY EXPIRY
     * Scheduled for 9:00 AM daily.
     */
    @Scheduled(cron = "0 0 9 * * *")
    public void sendWarrantyExpiryReminders() {
        LocalDate today = LocalDate.now();
        LocalDate thirtyDaysLater = today.plusDays(30);

        List<Warranty> expiringWarranties = warrantyRepository.findByWarrantyEndBetween(today, thirtyDaysLater);

        for (Warranty warranty : expiringWarranties) {
            String customerEmail = warranty.getCustomer().getEmail();
            if (customerEmail != null) {
                sendEmail(
                    customerEmail,
                    "Warranty Expiry Reminder: " + warranty.getProductName(),
                    "Dear " + warranty.getCustomer().getName() + ",\n\n" +
                    "This is a reminder that the warranty for your " + warranty.getProductName() + 
                    " (Serial: " + warranty.getSerialNumber() + ") will expire on " + warranty.getWarrantyEnd() + ".\n" +
                    "Please visit our shop if you require any maintenance before the expiry date."
                );
            }
        }
    }

    /**
     * ✅ TASK 2: FOLLOW UP ON PENDING SERVICE REQUESTS
     * Scheduled for 9:15 AM daily. Alerts the Admin.
     */
    @Scheduled(cron = "0 15 9 * * *")
    public void sendServiceFollowUpReminders() {
        List<String> pendingStatuses = List.of("PENDING", "IN_PROGRESS", "AWAITING_PARTS");
        List<ServiceRequest> openRequests = serviceRequestRepository.findByStatusIn(pendingStatuses);

        if (!openRequests.isEmpty()) {
            // In a real scenario, "admin@shop.com" would be your shop's official email
            sendEmail(
                "admin@shop.com",
                "Action Required: " + openRequests.size() + " Pending Service Requests",
                "The following service requests require attention:\n\n" +
                openRequests.stream()
                    .map(r -> "- ID: " + r.getId() + " | Type: " + r.getRequestType() + " | Status: " + r.getStatus())
                    .reduce("", (a, b) -> a + b + "\n")
            );
        }
    }

    // --- Private Helper Method to send simple emails ---
    private void sendEmail(String to, String subject, String body) {
        try {
            SimpleMailMessage message = new SimpleMailMessage();
            message.setFrom("your-shop-email@gmail.com");
            message.setTo(to);
            message.setSubject(subject);
            message.setText(body);
            mailSender.send(message);
            System.out.println("Email successfully sent to: " + to);
        } catch (Exception e) {
            System.err.println("Failed to send email to " + to + ": " + e.getMessage());
        }
    }
}