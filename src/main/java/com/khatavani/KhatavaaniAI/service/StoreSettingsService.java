package com.khatavani.KhatavaaniAI.service;

import com.khatavani.KhatavaaniAI.entity.User;
import com.khatavani.KhatavaaniAI.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.HashMap;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class StoreSettingsService {

    private final UserRepository userRepository;

    private User getCurrentUser() {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Shopkeeper not found: " + email));
    }

    @Transactional(readOnly = true)
    public Map getSettingsForCurrentShopkeeper() {
        User user = getCurrentUser();
        return buildProfileMap(user);
    }

    @Transactional
    public Map updateSettingsForCurrentShopkeeper(Map payload) {
        User user = getCurrentUser();

        if (payload.get("shopName") != null && !String.valueOf(payload.get("shopName")).isBlank()) {
            user.setShopName(String.valueOf(payload.get("shopName")).trim());
        }
        if (payload.get("phone") != null) {
            user.setPhone(String.valueOf(payload.get("phone")).trim());
        }
        if (payload.get("shopAddress") != null) {
            user.setShopAddress(String.valueOf(payload.get("shopAddress")).trim());
        }
        if (payload.get("gstin") != null) {
            user.setGstin(String.valueOf(payload.get("gstin")).trim().toUpperCase());
        }
        if (payload.get("upiId") != null) {
            user.setUpiId(String.valueOf(payload.get("upiId")).trim());
        }
        if (payload.get("invoiceFooter") != null) {
            user.setInvoiceFooter(String.valueOf(payload.get("invoiceFooter")).trim());
        }
        if (payload.get("receiptFormat") != null) {
            user.setReceiptFormat(String.valueOf(payload.get("receiptFormat")).trim());
        }

        User saved = userRepository.save(user);
        return buildProfileMap(saved);
    }

    private Map buildProfileMap(User u) {
        Map map = new HashMap();
        map.put("shopName", u.getShopName() != null ? u.getShopName() : "");
        map.put("email", u.getEmail() != null ? u.getEmail() : "");
        map.put("phone", u.getPhone() != null ? u.getPhone() : "");
        map.put("shopAddress", u.getShopAddress() != null ? u.getShopAddress() : "");
        map.put("gstin", u.getGstin() != null ? u.getGstin() : "");
        map.put("upiId", u.getUpiId() != null ? u.getUpiId() : "");
        map.put("invoiceFooter", u.getInvoiceFooter() != null
                ? u.getInvoiceFooter()
                : "Dhanyawaad! Dobara padharein. Sold goods once will not be taken back.");
        map.put("receiptFormat", u.getReceiptFormat() != null ? u.getReceiptFormat() : "80MM");
        return map;
    }
}