package com.project.battery.services;

import com.project.battery.models.Order;
import com.project.battery.models.Product;
import com.project.battery.repositories.OrderRepository;
import com.project.battery.repositories.ProductRepository; // 💡 NEW import
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional; // 💡 NEW import
import java.math.BigDecimal; // 💡 NEW import
// ... other imports ...

@Service
public class OrderService {
    private final OrderRepository orderRepository;
    private final ProductRepository productRepository; // 💡 NEW field

    // 💡 Constructor updated to inject ProductRepository
    public OrderService(OrderRepository orderRepository, ProductRepository productRepository) {
        this.orderRepository = orderRepository;
        this.productRepository = productRepository;
    }

    // Existing methods...

    // 💡 MODIFIED saveOrder method with Transactional logic
    @Transactional
    public Order saveOrder(Order order) {
        // 1. Fetch the product to ensure stock and price integrity
        Product product = productRepository.findById(order.getProduct().getId())
                .orElseThrow(() -> new RuntimeException("Product not found or invalid ID: " + order.getProduct().getId()));

        int quantity = order.getQuantity();

        // 2. Check stock level
        if (product.getStock() < quantity) {
            throw new RuntimeException("Insufficient stock for product: " + product.getName() + ". Available: " + product.getStock());
        }

        // 3. Calculate Total Amount
        // Price * Quantity (using BigDecimal for calculation accuracy)
        BigDecimal itemPrice = product.getPrice();
        BigDecimal totalAmount = itemPrice.multiply(BigDecimal.valueOf(quantity));
        
        // 4. Update the Order object
        order.setTotalAmount(totalAmount);
        order.setOrderStatus("PENDING"); // Initial status
        
        // 5. Decrement Stock
        product.setStock(product.getStock() - quantity);
        productRepository.save(product); // Save the updated stock level

        // 6. Save the Order
        return orderRepository.save(order);
    }

    public void deleteOrder(Long id) {
        orderRepository.deleteById(id);
    }
}