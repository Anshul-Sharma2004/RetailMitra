package com.khatavani.KhatavaaniAI.service;

import com.khatavani.KhatavaaniAI.entity.*;
import com.khatavani.KhatavaaniAI.model.enums.PaymentMode;
import com.khatavani.KhatavaaniAI.model.enums.PlanTier;
import com.khatavani.KhatavaaniAI.model.enums.Role;
import com.khatavani.KhatavaaniAI.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class DemoSeedService {

    public static final String DEMO_EMAIL = "sharmastore.demo@khatavani.ai";

    private final UserRepository userRepository;
    private final ProductRepository productRepository;
    private final CustomerRepository customerRepository;
    private final SaleRepository saleRepository;
    private final PasswordEncoder passwordEncoder;

    @Transactional
    public User getOrCreateSeededDemoUser() {
        User demoUser = userRepository.findByEmail(DEMO_EMAIL).orElseGet(() -> {
            User created = User.builder()
                    .email(DEMO_EMAIL)
                    .password(passwordEncoder.encode("Demo@Khatavani2026"))
                    .shopName("Sharma General & Kirana Store")
                    .phone("9876543210")
                    .role(Role.ROLE_SHOPKEEPER)
                    .plan(PlanTier.PRO)
                    .build();
            return userRepository.save(created);
        });

        // Agar demo user ke products pehle se seeded hain toh dubara duplicate na banayein
        List<Product> existingProducts = productRepository.findByUserId(demoUser.getId());
        if (!existingProducts.isEmpty()) {
            return demoUser;
        }

        // 1. Seed 10 Realistic Kirana Products (Mix of Healthy & Low Stock)
        List<Product> products = productRepository.saveAll(List.of(
                Product.builder().user(demoUser).name("Aashirvaad Shudh Chakki Atta 10kg").barcode("8901725121111").unit("BAG")
                        .costPrice(new BigDecimal("385.00")).sellingPrice(new BigDecimal("440.00"))
                        .stockQuantity(new BigDecimal("18.00")).minThreshold(new BigDecimal("5.00")).build(),

                Product.builder().user(demoUser).name("Fortune Sunlite Refined Oil 1L").barcode("8901725121112").unit("LITRE")
                        .costPrice(new BigDecimal("125.00")).sellingPrice(new BigDecimal("155.00"))
                        .stockQuantity(new BigDecimal("4.00")).minThreshold(new BigDecimal("8.00")).build(), // LOW STOCK

                Product.builder().user(demoUser).name("India Gate Basmati Rice 5kg").barcode("8901725121113").unit("BAG")
                        .costPrice(new BigDecimal("410.00")).sellingPrice(new BigDecimal("495.00"))
                        .stockQuantity(new BigDecimal("15.00")).minThreshold(new BigDecimal("5.00")).build(),

                Product.builder().user(demoUser).name("Tata Tea Premium 500g").barcode("8901725121114").unit("PACKET")
                        .costPrice(new BigDecimal("195.00")).sellingPrice(new BigDecimal("235.00"))
                        .stockQuantity(new BigDecimal("3.00")).minThreshold(new BigDecimal("6.00")).build(), // LOW STOCK

                Product.builder().user(demoUser).name("Tata Salt Iodized 1kg").barcode("8901725121115").unit("PACKET")
                        .costPrice(new BigDecimal("22.00")).sellingPrice(new BigDecimal("28.00"))
                        .stockQuantity(new BigDecimal("45.00")).minThreshold(new BigDecimal("10.00")).build(),

                Product.builder().user(demoUser).name("Amul Taaza Toned Milk 1L").barcode("8901725121116").unit("PACK")
                        .costPrice(new BigDecimal("64.00")).sellingPrice(new BigDecimal("72.00"))
                        .stockQuantity(new BigDecimal("2.00")).minThreshold(new BigDecimal("10.00")).build(), // LOW STOCK

                Product.builder().user(demoUser).name("Amul Pasteurised Butter 500g").barcode("8901725121117").unit("PACK")
                        .costPrice(new BigDecimal("245.00")).sellingPrice(new BigDecimal("275.00"))
                        .stockQuantity(new BigDecimal("12.00")).minThreshold(new BigDecimal("4.00")).build(),

                Product.builder().user(demoUser).name("Surf Excel Matic Liquid 1L").barcode("8901725121118").unit("BOTTLE")
                        .costPrice(new BigDecimal("185.00")).sellingPrice(new BigDecimal("225.00"))
                        .stockQuantity(new BigDecimal("14.00")).minThreshold(new BigDecimal("5.00")).build(),

                Product.builder().user(demoUser).name("Refined White Sugar (Loose)").barcode("8901725121119").unit("KG")
                        .costPrice(new BigDecimal("38.00")).sellingPrice(new BigDecimal("44.00"))
                        .stockQuantity(new BigDecimal("32.00")).minThreshold(new BigDecimal("10.00")).build(),

                Product.builder().user(demoUser).name("Toor Dal Arhar Unpolished 1kg").barcode("8901725121120").unit("PACKET")
                        .costPrice(new BigDecimal("135.00")).sellingPrice(new BigDecimal("162.00"))
                        .stockQuantity(new BigDecimal("20.00")).minThreshold(new BigDecimal("6.00")).build()
        ));

        // 2. Seed 4 Customers (3 with Pending Udhaar & Overdue Dates)
        List<Customer> customers = customerRepository.saveAll(List.of(
                Customer.builder().user(demoUser).name("Ramesh Kumar").phone("9876501234").email("ramesh.demo@example.com")
                        .creditLimit(new BigDecimal("5000.00")).currentDue(new BigDecimal("1450.00"))
                        .dueDate(LocalDate.now().minusDays(4)).build(), // Overdue

                Customer.builder().user(demoUser).name("Vikram Singh").phone("9876509911").email("vikram.demo@example.com")
                        .creditLimit(new BigDecimal("5000.00")).currentDue(new BigDecimal("2340.00"))
                        .dueDate(LocalDate.now().minusDays(2)).build(), // Overdue

                Customer.builder().user(demoUser).name("Sunita Verma").phone("9876505678").email("sunita.demo@example.com")
                        .creditLimit(new BigDecimal("3000.00")).currentDue(new BigDecimal("820.00"))
                        .dueDate(LocalDate.now().plusDays(5)).build(),

                Customer.builder().user(demoUser).name("Pooja Sharma").phone("9876504422").email("pooja.demo@example.com")
                        .creditLimit(new BigDecimal("4000.00")).currentDue(BigDecimal.ZERO)
                        .dueDate(LocalDate.now().plusDays(10)).build()
        ));

        // 3. Seed 6 Realistic Past Sales Invoices
        createSampleInvoice(demoUser, null, PaymentMode.UPI, products.get(0), new BigDecimal("2"));
        createSampleInvoice(demoUser, customers.get(0), PaymentMode.UDHAAR, products.get(2), new BigDecimal("2"));
        createSampleInvoice(demoUser, customers.get(3), PaymentMode.CASH, products.get(1), new BigDecimal("3"));
        createSampleInvoice(demoUser, null, PaymentMode.UPI, products.get(6), new BigDecimal("2"));
        createSampleInvoice(demoUser, customers.get(1), PaymentMode.UDHAAR, products.get(3), new BigDecimal("4"));
        createSampleInvoice(demoUser, null, PaymentMode.CASH, products.get(9), new BigDecimal("3"));

        return demoUser;
    }

    private void createSampleInvoice(User user, Customer customer, PaymentMode mode, Product product, BigDecimal qty) {
        BigDecimal total = product.getSellingPrice().multiply(qty);
        Sale sale = Sale.builder()
                .user(user)
                .customer(customer)
                .invoiceNo("INV-" + UUID.randomUUID().toString().substring(0, 6).toUpperCase())
                .totalAmount(total)
                .discountAmount(BigDecimal.ZERO)
                .netAmount(total)
                .paymentMode(mode)
                .build();

        SaleItem item = SaleItem.builder()
                .sale(sale)
                .product(product)
                .quantity(qty)
                .unitPrice(product.getSellingPrice())
                .subtotal(total)
                .build();

        sale.setItems(List.of(item));
        saleRepository.save(sale);
    }
}