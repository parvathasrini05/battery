package com.project.battery.controllers;

import com.project.battery.models.ServiceRequest;
import com.project.battery.services.ServiceRequestService;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/services")
@CrossOrigin
public class ServiceController {

    private final ServiceRequestService serviceRequestService;

    public ServiceController(ServiceRequestService serviceRequestService) {
        this.serviceRequestService = serviceRequestService;
    }

    @GetMapping
    public List<ServiceRequest> getAllRequests() {
        return serviceRequestService.getAllRequests();
    }

    @GetMapping("/{id}")
    public Optional<ServiceRequest> getRequestById(@PathVariable Long id) {
        return serviceRequestService.getRequestById(id);
    }

    // FOR CUSTOMERS: Request a service (Distilled water/Diagnosis)
    @PostMapping
    public ServiceRequest createRequest(@RequestBody ServiceRequest request) {
        return serviceRequestService.saveRequest(request);
    }

    // FOR ADMIN: Update status to COMPLETED
    @PutMapping("/{id}/status")
    public ServiceRequest updateStatus(@PathVariable Long id, @RequestParam String status) {
        return serviceRequestService.updateStatus(id, status);
    }

    @DeleteMapping("/{id}")
    public void deleteRequest(@PathVariable Long id) {
        serviceRequestService.deleteRequest(id);
    }
}