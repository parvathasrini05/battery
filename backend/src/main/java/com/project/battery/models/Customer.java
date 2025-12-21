package com.project.battery.models;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.OneToOne;
import jakarta.persistence.JoinColumn;

@Entity
@Table(name = "customers")
public class Customer {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String firstName; // UPDATED from 'name'
    private String lastName; // NEW
    private String email;
    private String phone;
    private String address;
    @OneToOne
    @JoinColumn(name = "user_id", referencedColumnName = "id")
    private User user;// NEW: For delivery/installation

    public Customer() {}

    // ----- Utility Getter for Compatibility -----
    /**
     * Provides the full name (first + last) required by services
     * like NotificationService that were looking for a simple 'name' field.
     */
    public String getName() { 
        if (firstName == null && lastName == null) {
            return "N/A";
        }
        return (firstName != null ? firstName : "") + 
               (lastName != null ? " " + lastName : "");
    }
    // -------------------------------------------

    // ----- Getters and Setters -----
    public Long getId() { 
        return id; 
    }
    public void setId(Long id) { 
        this.id = id; 
    }

    public String getFirstName() { 
        return firstName; 
    }
    public void setFirstName(String firstName) { 
        this.firstName = firstName; 
    }

    public String getLastName() { 
        return lastName; 
    }
    public void setLastName(String lastName) { 
        this.lastName = lastName; 
    }

    public String getEmail() { 
        return email; 
    }
    public void setEmail(String email) { 
        this.email = email; 
    }

    public String getPhone() { 
        return phone; 
    }
    public void setPhone(String phone) { 
        this.phone = phone; 
    }

    public String getAddress() { 
        return address; 
    }
    public void setAddress(String address) { 
        this.address = address; 
    }
    public void setUser(User user) {
        this.user = user;
    }

    // Also add the Getter to avoid future errors
    public User getUser() {
        return user;
    }
}