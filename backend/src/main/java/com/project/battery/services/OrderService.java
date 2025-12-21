package com.project.battery.services;

import com.project.battery.models.Order;
import com.project.battery.models.Product;
import com.project.battery.models.Invoice; // NEW IMPORT: Invoice Model
import com.project.battery.repositories.OrderRepository;
import com.project.battery.repositories.ProductRepository;
import com.project.battery.repositories.InvoiceRepository; // NEW IMPORT: Invoice Repository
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
    private final InvoiceRepository invoiceRepository; 

    public OrderService(OrderRepository orderRepository, ProductRepository productRepository, InvoiceRepository invoiceRepository) {
        this.orderRepository = orderRepository;
        this.productRepository = productRepository;
        this.invoiceRepository = invoiceRepository; 
    }

    // --- CRUD Operations ---
    public List<Order> getOrdersByCustomerId(Long userId) {
        return orderRepository.findByCustomerId(userId);
    }
    
    public List<Order> getAllOrders() { 
        return orderRepository.findAll(); 
    }
    
    
    public Optional<Order> getOrderById(Long id) { 
        return orderRepository.findById(id); 
    }

    /**
     * UPDATED: Transactional logic for stock decrement, calculation, and IMMUTABLE INVOICE GENERATION.
     * This method ensures that if the order is saved, the stock is updated and the invoice is created.
     */
    @Transactional
    public Order saveOrder(Order order) {
        // --- 1. STOCK VALIDATION & DECREMENT ---
        Product product = productRepository.findById(order.getProduct().getId())
                .orElseThrow(() -> new RuntimeException("Product not found or invalid ID: " + order.getProduct().getId()));

        int quantity = order.getQuantity();

        if (product.getStock() < quantity) {
            throw new RuntimeException("Insufficient stock for product: " + product.getName() + ". Available: " + product.getStock());
        }

        BigDecimal itemPrice = product.getPrice();
        BigDecimal totalAmount = itemPrice.multiply(BigDecimal.valueOf(quantity));
        
        // --- 2. ORDER SAVE & STOCK UPDATE ---
        order.setTotalAmount(totalAmount);
        order.setOrderStatus("PAID"); 
        
        product.setStock(product.getStock() - quantity);
        productRepository.save(product);

        Order savedOrder = orderRepository.save(order);
        
        // --- 3. INVOICE FINALIZATION (CRITICAL STEP) ---
        finalizeInvoice(savedOrder);

        return savedOrder;
    }
    
    public void deleteOrder(Long id) { 
    	Order order = orderRepository.findById(id)
    	        .orElseThrow(() -> new RuntimeException("Order not found"));

    	    // ✅ Instead of deleting, just change the status
    	    order.setOrderStatus("CANCELLED");
    	    orderRepository.save(order);
    }
    
    // --- Invoice Generation Logic ---
    
    /**
     * Internal method to create a final, immutable invoice record.
     * @param order The newly created Order object.
     */
    private Invoice finalizeInvoice(Order order) {
        Invoice invoice = new Invoice();
        
        // A. Generate Unique Invoice Number 
        String invoiceNum = "INV-" + LocalDate.now().getYear() + "-" + String.format("%05d", order.getId()); 
        invoice.setInvoiceNumber(invoiceNum);
        
        // B. Set Metadata
        invoice.setInvoiceDate(LocalDate.now());
        invoice.setOrder(order);
        invoice.setStatus("PAID"); 
        
        // C. Recalculate and Finalize Totals
        // NOTE: Replace these placeholder methods with your actual implementation.
        BigDecimal subTotal = calculateOrderSubTotal(order);
        BigDecimal taxRate = new BigDecimal("0.18"); // Example 18% tax
        BigDecimal taxAmount = subTotal.multiply(taxRate);
        BigDecimal deliveryFee = getDeliveryFee(order);
        BigDecimal grandTotal = subTotal.add(taxAmount).add(deliveryFee);
        
        invoice.setSubTotal(subTotal);
        invoice.setTaxAmount(taxAmount);
        invoice.setDeliveryFee(deliveryFee);
        invoice.setGrandTotal(grandTotal);
        
        // D. Store Item Details for Audit
        invoice.setItemDetailsJson(convertOrderItemsToJson(order)); 
        
        // E. Save the finalized invoice
        return invoiceRepository.save(invoice);
    }
    
    // ----------------------------------------------------------------------
    // --- Placeholder Methods You Must Implement ---
    // ----------------------------------------------------------------------

    private BigDecimal calculateOrderSubTotal(Order order) {
        // Implementation: Calculate total cost of items only.
        return order.getTotalAmount(); 
    }
    
    private BigDecimal getDeliveryFee(Order order) {
        // Implementation: Logic to determine delivery charge based on order or customer location.
        return new BigDecimal("100.00"); // Placeholder
    }
    
    private String convertOrderItemsToJson(Order order) {
        // Implementation: Serialize order items into a JSON string for the invoice record.
        return String.format("[{\"productId\": %d, \"name\": \"%s\", \"quantity\": %d, \"price\": %s}]",
            order.getProduct().getId(), order.getProduct().getName(), order.getQuantity(), order.getTotalAmount().divide(BigDecimal.valueOf(order.getQuantity())).toString()); 
    }

    // --- Reporting Methods ---
    
    /**
     * Sales Report Generation.
     */
    public Map<String, Object> generateSalesReport(LocalDate startDate, LocalDate endDate) {
        // NOTE: Assumes findByOrderDateBetween is implemented in OrderRepository
        List<Order> sales = orderRepository.findByOrderDateBetween(startDate, endDate);
        
        BigDecimal totalRevenue = sales.stream()
            .map(Order::getTotalAmount)
            .reduce(BigDecimal.ZERO, BigDecimal::add);
            
        long totalItemsSold = sales.stream()
            .mapToLong(Order::getQuantity)
            .sum();

        return Map.of(
            "startDate", startDate.toString(),
            "endDate", endDate.toString(),
            "totalRevenue", totalRevenue.toString(),
            "totalOrders", sales.size(),
            "totalItemsSold", totalItemsSold
        );
    }
    
    /**
     * Product Demand Calculation.
     */
    public long calculateProductDemand(Long productId, LocalDate startDate, LocalDate endDate) {
        // NOTE: Assumes findByProductIdAndOrderDateBetween is implemented in OrderRepository
        List<Order> orders = orderRepository.findByProductIdAndOrderDateBetween(productId, startDate, endDate);
        
        return orders.stream()
            .mapToLong(Order::getQuantity)
            .sum();
    }
}