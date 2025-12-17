package com.project.battery.models;

import java.math.BigDecimal;
import java.util.Map;

public record DashboardDTO(
    long totalCustomers,
    long pendingServiceRequests,
    long lowStockProducts,
    long activeWarranties,
    BigDecimal totalRevenue,
    long totalOrders
) {}