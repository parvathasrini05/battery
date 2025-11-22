package com.project.battery.services;

import com.project.battery.models.Order;
import com.project.battery.models.Product;
import com.project.battery.repositories.OrderRepository;
import com.project.battery.repositories.ProductRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;

@Service
public class OrderService {
    private final OrderRepository orderRepository;
    private final ProductRepository productRepository; // 💡 ProductRepository is correctly injected

    public OrderService(OrderRepository orderRepository, ProductRepository productRepository) {
        this.orderRepository = orderRepository;
        this.productRepository = productRepository;
    }

    public List<Order> getAllOrders() {
        return orderRepository.findAll();
    }

    public Optional<Order> getOrderById(Long id) {
        return orderRepository.findById(id);
    }

    // ✅ MODIFIED: Transactional logic for stock decrement and calculation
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
        BigDecimal itemPrice = product.getPrice();
        BigDecimal totalAmount = itemPrice.multiply(BigDecimal.valueOf(quantity));
        
        // 4. Update the Order object
        order.setTotalAmount(totalAmount);
        order.setOrderStatus("PENDING");
        
        // 5. Decrement Stock
        product.setStock(product.getStock() - quantity);
        productRepository.save(product);

        // 6. Save the Order
        return orderRepository.save(order);
    }

    public void deleteOrder(Long id) {
        orderRepository.deleteById(id);
    }
}