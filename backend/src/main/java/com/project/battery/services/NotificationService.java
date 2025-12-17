package com.project.battery.services;

import com.project.battery.models.*;
import com.project.battery.repositories.*;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;

@Service
public class NotificationService {

    private final WarrantyRepository warrantyRepository;
    private final ServiceRequestRepository serviceRequestRepository;
    private final NotificationRepository notificationRepository;
    private final UserRepository userRepository;

    public NotificationService(WarrantyRepository warrantyRepository, 
                               ServiceRequestRepository serviceRequestRepository,
                               NotificationRepository notificationRepository,
                               UserRepository userRepository) {
        this.warrantyRepository = warrantyRepository;
        this.serviceRequestRepository = serviceRequestRepository;
        this.notificationRepository = notificationRepository;
        this.userRepository = userRepository;
    }

    /**
     * ✅ TASK 1: Internal Warranty Expiry Alert
     * Runs daily at 9:00 AM.
     */
    @Scheduled(cron = "0 0 9 * * *")
    @Transactional
    public void createWarrantyExpiryNotifications() {
        LocalDate today = LocalDate.now();
        LocalDate thirtyDaysLater = today.plusDays(30);

        List<Warranty> expiringWarranties = warrantyRepository.findByWarrantyEndBetween(today, thirtyDaysLater);

        for (Warranty warranty : expiringWarranties) {
            userRepository.findByEmail(warranty.getCustomer().getEmail()).ifPresent(user -> {
                String title = "Warranty Reminder";
                String msg = "Your warranty for " + warranty.getProductName() + " expires on " + warranty.getWarrantyEnd();
                notificationRepository.save(new Notification(title, msg, user));
            });
        }
    }

    /**
     * ✅ TASK 2: Internal Admin Service Alerts
     * Runs daily at 9:15 AM.
     */
    @Scheduled(cron = "0 15 9 * * *")
    @Transactional
    public void createAdminServiceAlerts() {
        List<String> pendingStatuses = List.of("PENDING", "IN_PROGRESS");
        List<ServiceRequest> openRequests = serviceRequestRepository.findByStatusIn(pendingStatuses);

        if (!openRequests.isEmpty()) {
            List<User> admins = userRepository.findAll().stream()
                    .filter(u -> "ADMIN".equals(u.getRole())).toList();

            for (User admin : admins) {
                notificationRepository.save(new Notification(
                    "Service Pending", 
                    "There are " + openRequests.size() + " service requests waiting for action.", 
                    admin
                ));
            }
        }
    }

    public List<Notification> getUserNotifications(Long userId) {
        return notificationRepository.findByUserIdOrderByCreatedAtDesc(userId);
    }

    public void markAsRead(Long notificationId) {
        notificationRepository.findById(notificationId).ifPresent(n -> {
            n.setRead(true);
            notificationRepository.save(n);
        });
    }
}