package com.project.battery.services;

import com.project.battery.models.*;
import com.project.battery.repositories.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;
import java.util.Map;

@Service
public class OrderService {
    
    private final OrderRepository orderRepository;
    private final ProductRepository productRepository;
    private final AccessoryRepository accessoryRepository; // ✅ Added
    private final InvoiceRepository invoiceRepository; 

    public OrderService(OrderRepository orderRepository, 
                        ProductRepository productRepository, 
                        AccessoryRepository accessoryRepository, // ✅ Added
                        InvoiceRepository invoiceRepository) {
        this.orderRepository = orderRepository;
        this.productRepository = productRepository;
        this.accessoryRepository = accessoryRepository; // ✅ Added
        this.invoiceRepository = invoiceRepository; 
    }

    public List<Order> getOrdersByCustomerId(Long userId) {
        return orderRepository.findByCustomerId(userId);
    }
    
    public List<Order> getAllOrders() { 
        return orderRepository.findAll(); 
    }
    
    public Optional<Order> getOrderById(Long id) { 
        return orderRepository.findById(id); 
    }

    @Transactional
    public Order saveOrder(Order order) {
        BigDecimal itemPrice;
        int quantity = order.getQuantity();

        // ✅ LOGIC: Determine if this is a Battery or an Accessory order
        if (order.getProduct() != null && order.getProduct().getId() != null) {
            Product product = productRepository.findById(order.getProduct().getId())
                    .orElseThrow(() -> new RuntimeException("Product not found ID: " + order.getProduct().getId()));

            if (product.getStock() < quantity) {
                throw new RuntimeException("Insufficient stock for: " + product.getName());
            }

            itemPrice = product.getPrice();
            product.setStock(product.getStock() - quantity);
            productRepository.save(product);
        } 
        else if (order.getAccessory() != null && order.getAccessory().getId() != null) {
            // ✅ Fix: Check the singular 'accessory' table as per your Model mapping
            Accessory accessory = accessoryRepository.findById(order.getAccessory().getId())
                    .orElseThrow(() -> new RuntimeException("Accessory not found ID: " + order.getAccessory().getId()));

            if (accessory.getStockQuantity() < quantity) {
                throw new RuntimeException("Insufficient stock for: " + accessory.getName());
            }

            itemPrice = accessory.getPrice();
            accessory.setStockQuantity(accessory.getStockQuantity() - quantity);
            accessoryRepository.save(accessory);
        } 
        else {
            throw new RuntimeException("No valid product or accessory selected for order.");
        }

        BigDecimal totalAmount = itemPrice.multiply(BigDecimal.valueOf(quantity));
        order.setTotalAmount(totalAmount);
        order.setOrderStatus("PAID"); 
        
        Order savedOrder = orderRepository.save(order);
        finalizeInvoice(savedOrder);

        return savedOrder;
    }
    
    public void deleteOrder(Long id) { 
        Order order = orderRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Order not found"));
        order.setOrderStatus("CANCELLED");
        orderRepository.save(order);
    }
    
    private Invoice finalizeInvoice(Order order) {
        Invoice invoice = new Invoice();
        String invoiceNum = "INV-" + LocalDate.now().getYear() + "-" + String.format("%05d", order.getId()); 
        invoice.setInvoiceNumber(invoiceNum);
        invoice.setInvoiceDate(LocalDate.now());
        invoice.setOrder(order);
        invoice.setStatus("PAID"); 
        
        BigDecimal subTotal = order.getTotalAmount();
        BigDecimal taxRate = new BigDecimal("0.18");
        BigDecimal taxAmount = subTotal.multiply(taxRate);
        BigDecimal deliveryFee = new BigDecimal("100.00");
        BigDecimal grandTotal = subTotal.add(taxAmount).add(deliveryFee);
        
        invoice.setSubTotal(subTotal);
        invoice.setTaxAmount(taxAmount);
        invoice.setDeliveryFee(deliveryFee);
        invoice.setGrandTotal(grandTotal);
        
        // Handle Item Name for Invoice Audit
        String itemName = (order.getProduct() != null) ? order.getProduct().getName() : order.getAccessory().getName();
        invoice.setItemDetailsJson(String.format("[{\"name\": \"%s\", \"qty\": %d, \"price\": %s}]", 
            itemName, order.getQuantity(), order.getTotalAmount().toString()));
        
        return invoiceRepository.save(invoice);
    }

    public Map<String, Object> generateSalesReport(LocalDate startDate, LocalDate endDate) {
        List<Order> sales = orderRepository.findByOrderDateBetween(startDate, endDate);
        BigDecimal totalRevenue = sales.stream().map(Order::getTotalAmount).reduce(BigDecimal.ZERO, BigDecimal::add);
        return Map.of("totalRevenue", totalRevenue, "totalOrders", sales.size());
    }
    
    public long calculateProductDemand(Long productId, LocalDate startDate, LocalDate endDate) {
        List<Order> orders = orderRepository.findByProductIdAndOrderDateBetween(productId, startDate, endDate);
        return orders.stream().mapToLong(Order::getQuantity).sum();
    }
}