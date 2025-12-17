package com.project.battery.services;

import com.project.battery.models.*;
import com.project.battery.repositories.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Service
public class ServiceRequestService {
    private final ServiceRequestRepository serviceRequestRepository;
    private final NotificationRepository notificationRepository;
    private final UserRepository userRepository;

    public ServiceRequestService(ServiceRequestRepository serviceRequestRepository, 
                                 NotificationRepository notificationRepository, 
                                 UserRepository userRepository) {
        this.serviceRequestRepository = serviceRequestRepository;
        this.notificationRepository = notificationRepository;
        this.userRepository = userRepository;
    }

    public List<ServiceRequest> getAllRequests() {
        return serviceRequestRepository.findAll();
    }

    public Optional<ServiceRequest> getRequestById(Long id) {
        return serviceRequestRepository.findById(id);
    }

    // CUSTOMER ACTION: Create request
    public ServiceRequest saveRequest(ServiceRequest serviceRequest) {
        serviceRequest.setRequestDate(LocalDate.now());
        serviceRequest.setStatus("PENDING");
        return serviceRequestRepository.save(serviceRequest);
    }

    // ADMIN ACTION: Update status to COMPLETED and notify user
    @Transactional
    public ServiceRequest updateStatus(Long id, String status) {
        ServiceRequest request = serviceRequestRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Service Request not found"));
        
        request.setStatus(status);
        
        // Logic to notify the customer on the SunPower website
        if (request.getCustomer() != null) {
            userRepository.findByEmail(request.getCustomer().getEmail()).ifPresent(user -> {
                String title = "Service Updated";
                String msg = "Your request for " + request.getRequestType() + " is now " + status;
                notificationRepository.save(new Notification(title, msg, user));
            });
        }
        
        return serviceRequestRepository.save(request);
    }

    public void deleteRequest(Long id) {
        serviceRequestRepository.deleteById(id);
    }
}