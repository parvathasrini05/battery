package com.project.battery.models;

import jakarta.persistence.*;
import java.time.LocalDate;

@Entity
@Table(name = "service_requests") 
public class ServiceRequest {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String requestType;     // e.g., "Refill Distilled Water", "Diagnosis"
    private String issueDescription; 
    private String status;          // PENDING, COMPLETED
    private LocalDate requestDate;

    @ManyToOne(fetch = FetchType.LAZY) 
    @JoinColumn(name = "customer_id") 
    private Customer customer;

    public ServiceRequest() {}

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getRequestType() { return requestType; }
    public void setRequestType(String requestType) { this.requestType = requestType; }
    public String getIssueDescription() { return issueDescription; }
    public void setIssueDescription(String issueDescription) { this.issueDescription = issueDescription; }
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
    public LocalDate getRequestDate() { return requestDate; }
    public void setRequestDate(LocalDate requestDate) { this.requestDate = requestDate; }
    public Customer getCustomer() { return customer; }
    public void setCustomer(Customer customer) { this.customer = customer; }
}