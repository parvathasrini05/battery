package com.project.battery.repositories;

import com.project.battery.models.Invoice;
import org.springframework.data.jpa.repository.JpaRepository;

public interface InvoiceRepository extends JpaRepository<Invoice, Long> {
    // Custom repository methods for finding invoices can be added here
}