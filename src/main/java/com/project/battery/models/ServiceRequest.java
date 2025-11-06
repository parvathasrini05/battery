package com.project.battery.models;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDate;

@Entity
@Data
public class ServiceRequest {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String issueDescription;
    private String status; // Pending, Completed
    private LocalDate requestDate;

    @ManyToOne
    private Customer customer;
}
