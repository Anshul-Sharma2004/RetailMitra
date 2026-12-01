package com.khatavani.KhatavaaniAI.ai;

import com.khatavani.KhatavaaniAI.entity.Customer;
import com.khatavani.KhatavaaniAI.entity.Product;
import com.khatavani.KhatavaaniAI.entity.User;
import com.khatavani.KhatavaaniAI.repository.CustomerRepository;
import com.khatavani.KhatavaaniAI.repository.ProductRepository;
import com.khatavani.KhatavaaniAI.repository.SaleRepository;
import com.khatavani.KhatavaaniAI.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Description;
import org.springframework.security.core.context.SecurityContextHolder;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.time.format.TextStyle;
import java.util.Comparator;
import java.util.List;
import java.util.Locale;
import java.util.function.Function;
import java.util.stream.Collectors;

@Configuration
@RequiredArgsConstructor
public class AiTools {

    private final ProductRepository productRepository;
    private final SaleRepository saleRepository;
    private final CustomerRepository customerRepository;
    private final UserRepository userRepository;

    private User getCurrentShopkeeper() {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Shopkeeper not found: " + email));
    }

    // =========================================================================
    // TOOL 1: Live Product Stock & Price Check
    // =========================================================================
    public record StockRequest(String productName) {}
    public record StockResponse(
            String productName,
            BigDecimal remainingStock,
            BigDecimal minThreshold,
            String unit,
            BigDecimal sellingPrice,
            String status
    ) {}

    @Bean
    @Description("Checks the remaining stock quantity, unit, selling price, and low-stock status for a specific product in the shopkeeper's store.")
    public Function<StockRequest, StockResponse> checkProductStock() {
        return request -> {
            Long userId = getCurrentShopkeeper().getId();
            var products = productRepository.findByUserId(userId);
            var matched = products.stream()
                    .filter(p -> p.getName().toLowerCase().contains(request.productName().toLowerCase()))
                    .findFirst();

            if (matched.isPresent()) {
                var p = matched.get();
                String status = p.getStockQuantity().compareTo(p.getMinThreshold()) <= 0 ? "LOW_STOCK" : "IN_STOCK";
                return new StockResponse(
                        p.getName(),
                        p.getStockQuantity(),
                        p.getMinThreshold(),
                        p.getUnit(),
                        p.getSellingPrice(),
                        status
                );
            }
            return new StockResponse(request.productName(), BigDecimal.ZERO, BigDecimal.ZERO, "N/A", BigDecimal.ZERO, "NOT_FOUND");
        };
    }

    // =========================================================================
    // TOOL 2: Today's Total Sales & Store Summary
    // =========================================================================
    public record SalesRequest(String dummy) {}
    public record SalesResponse(
            String shopName,
            BigDecimal todayTotalRevenue,
            long todayBillCount,
            BigDecimal totalPendingUdhaar
    ) {}

    @Bean
    @Description("Returns today's total sales revenue, total bill count, and overall pending customer udhaar for the logged-in shopkeeper.")
    public Function<SalesRequest, SalesResponse> getTodayTotalSales() {
        return request -> {
            User shopkeeper = getCurrentShopkeeper();
            Long userId = shopkeeper.getId();

            LocalDateTime startOfDay = LocalDate.now().atStartOfDay();
            LocalDateTime endOfDay = LocalDate.now().atTime(LocalTime.MAX);

            BigDecimal total = saleRepository.calculateTodaySalesByUserId(userId, startOfDay, endOfDay);
            long billCount = saleRepository.countTodayBillsByUserId(userId, startOfDay, endOfDay);
            BigDecimal pendingUdhaar = customerRepository.calculateTotalPendingUdhaarByUserId(userId);

            return new SalesResponse(
                    shopkeeper.getShopName(),
                    total != null ? total : BigDecimal.ZERO,
                    billCount,
                    pendingUdhaar != null ? pendingUdhaar : BigDecimal.ZERO
            );
        };
    }

    // =========================================================================
    // TOOL 3: Monthly Sales Performance Summary (Current or Previous Month)
    // =========================================================================
    public record MonthlySalesRequest(String period) {}
    public record MonthlySalesResponse(
            String shopName,
            String monthLabel,
            BigDecimal monthlyTotalRevenue,
            long monthlyBillCount,
            BigDecimal averageBillValue
    ) {}

    @Bean
    @Description("Returns monthly sales revenue, total invoices generated, and average order value. Pass period as 'CURRENT' for this month or 'LAST' for previous month.")
    public Function<MonthlySalesRequest, MonthlySalesResponse> getMonthlySalesSummary() {
        return request -> {
            User shopkeeper = getCurrentShopkeeper();
            Long userId = shopkeeper.getId();

            LocalDate today = LocalDate.now();
            boolean isLastMonth = request.period() != null &&
                    (request.period().toUpperCase().contains("LAST") || request.period().toUpperCase().contains("PREV"));

            LocalDate targetDate = isLastMonth ? today.minusMonths(1) : today;
            LocalDate firstDay = targetDate.withDayOfMonth(1);
            LocalDate lastDay = targetDate.withDayOfMonth(targetDate.lengthOfMonth());

            LocalDateTime start = firstDay.atStartOfDay();
            LocalDateTime end = lastDay.atTime(LocalTime.MAX);

            BigDecimal monthlyRevenue = saleRepository.calculateTodaySalesByUserId(userId, start, end);
            monthlyRevenue = monthlyRevenue != null ? monthlyRevenue : BigDecimal.ZERO;

            long monthlyBills = saleRepository.countTodayBillsByUserId(userId, start, end);
            BigDecimal avgOrder = monthlyBills > 0
                    ? monthlyRevenue.divide(BigDecimal.valueOf(monthlyBills), 2, RoundingMode.HALF_UP)
                    : BigDecimal.ZERO;

            String monthLabel = targetDate.getMonth().getDisplayName(TextStyle.FULL, Locale.ENGLISH) + " " + targetDate.getYear();

            return new MonthlySalesResponse(
                    shopkeeper.getShopName(),
                    monthLabel,
                    monthlyRevenue,
                    monthlyBills,
                    avgOrder
            );
        };
    }

    // =========================================================================
    // TOOL 4: Low-Stock & Smart Reorder Suggestions
    // =========================================================================
    public record LowStockRequest(String dummy) {}
    public record LowStockItemDTO(String name, BigDecimal currentStock, BigDecimal minThreshold, String unit, BigDecimal suggestedReorderQty) {}
    public record LowStockListResponse(int lowStockCount, List<LowStockItemDTO> items) {}

    @Bean
    @Description("Returns the list of low-stock products at or below minimum threshold along with recommended reorder quantities.")
    public Function<LowStockRequest, LowStockListResponse> getLowStockReorderList() {
        return request -> {
            Long userId = getCurrentShopkeeper().getId();
            List<Product> lowItems = productRepository.findLowStockProductsByUserId(userId);

            List<LowStockItemDTO> dtos = lowItems.stream().map(p -> {
                BigDecimal target = p.getMinThreshold().multiply(BigDecimal.valueOf(2));
                BigDecimal reorderQty = target.subtract(p.getStockQuantity()).max(BigDecimal.ONE);
                return new LowStockItemDTO(
                        p.getName(),
                        p.getStockQuantity(),
                        p.getMinThreshold(),
                        p.getUnit(),
                        reorderQty
                );
            }).collect(Collectors.toList());

            return new LowStockListResponse(dtos.size(), dtos);
        };
    }

    // =========================================================================
    // TOOL 5: Customer Udhaar & Overdue Recovery Check
    // =========================================================================
    public record UdhaarRequest(String customerName) {}
    public record CustomerDueInfo(String name, String phone, BigDecimal currentDue, String dueDate, boolean isOverdue) {}
    public record UdhaarResponse(BigDecimal totalShopUdhaar, List<CustomerDueInfo> matchingOrTopCustomers) {}

    @Bean
    @Description("Checks pending udhaar credit balance for a specific customer or lists top customers with pending dues.")
    public Function<UdhaarRequest, UdhaarResponse> checkUdhaarDetails() {
        return request -> {
            Long userId = getCurrentShopkeeper().getId();
            List<Customer> allCustomers = customerRepository.findByUserId(userId);
            BigDecimal totalDue = customerRepository.calculateTotalPendingUdhaarByUserId(userId);

            String search = request.customerName() != null ? request.customerName().trim().toLowerCase() : "";

            List<Customer> filtered = allCustomers.stream()
                    .filter(c -> search.isEmpty() || search.equals("all") || c.getName().toLowerCase().contains(search))
                    .filter(c -> c.getCurrentDue() != null && c.getCurrentDue().compareTo(BigDecimal.ZERO) > 0)
                    .sorted(Comparator.comparing(Customer::getCurrentDue).reversed())
                    .limit(5)
                    .collect(Collectors.toList());

            List<CustomerDueInfo> infoList = filtered.stream().map(c -> new CustomerDueInfo(
                    c.getName(),
                    c.getPhone(),
                    c.getCurrentDue(),
                    c.getDueDate() != null ? c.getDueDate().toString() : "No Due Date",
                    c.getDueDate() != null && c.getDueDate().isBefore(LocalDate.now())
            )).collect(Collectors.toList());

            return new UdhaarResponse(totalDue != null ? totalDue : BigDecimal.ZERO, infoList);
        };
    }

    // =========================================================================
    // TOOL 6: Top Selling Products Leaderboard
    // =========================================================================
    public record TopProductsRequest(String dummy) {}
    public record TopSellingItem(String productName, String unit, BigDecimal qtySold, BigDecimal revenueGenerated) {}
    public record TopProductsResponse(List<TopSellingItem> topItems) {}

    @Bean
    @Description("Returns the top-selling products ranked by units sold along with total revenue generated.")
    public Function<TopProductsRequest, TopProductsResponse> getTopSellingItems() {
        return request -> {
            Long userId = getCurrentShopkeeper().getId();
            List<Object[]> rows = saleRepository.getTopSellingProducts(userId);

            List<TopSellingItem> topList = rows.stream().map(r -> new TopSellingItem(
                    (String) r[0],
                    (String) r[1],
                    new BigDecimal(r[2].toString()),
                    new BigDecimal(r[3].toString())
            )).collect(Collectors.toList());

            return new TopProductsResponse(topList);
        };
    }
}