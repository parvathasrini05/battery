package com.project.battery.models;

import jakarta.persistence.*;
import java.time.LocalDate;
// Removed: import com.project.battery.models.Customer; <--- DELETED THIS LINE

@Entity
@Table(name = "service_requests") 
public class ServiceRequest {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // --- ADDED FIELD ---
    private String requestType; 
    
    private String issueDescription;
    private String status; // Pending, Completed
    private LocalDate requestDate;

    // Relationship is correct, but needs getters/setters
    @ManyToOne(fetch = FetchType.LAZY) 
    @JoinColumn(name = "customer_id") 
    private Customer customer;

    // --- GETTERS ---
    public Long getId() { return id; }
    public String getRequestType() { return requestType; } 
    public String getIssueDescription() { return issueDescription; }
    public String getStatus() { return status; } 
    public LocalDate getRequestDate() { return requestDate; }
    public Customer getCustomer() { return customer; } 

    // --- SETTERS ---
    public void setId(Long id) { this.id = id; }
    public void setRequestType(String requestType) { this.requestType = requestType; } 
    public void setIssueDescription(String issueDescription) { this.issueDescription = issueDescription; }
    public void setStatus(String status) { this.status = status; }
    public void setRequestDate(LocalDate requestDate) { this.requestDate = requestDate; }
    public void setCustomer(Customer customer) { this.customer = customer; }
}