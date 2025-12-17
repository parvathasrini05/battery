package com.project.battery.controllers;

import com.project.battery.models.DashboardDTO; // Updated import
import com.project.battery.services.DashboardService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/admin/dashboard")
@CrossOrigin
public class DashboardController {

    private final DashboardService dashboardService;

    public DashboardController(DashboardService dashboardService) {
        this.dashboardService = dashboardService;
    }

    @GetMapping("/summary")
    public DashboardDTO getSummary() {
        return dashboardService.getAdminStats();
    }
}