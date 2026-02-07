package com.viettravell.backend.controller;

import com.viettravell.backend.entity.User;
import com.viettravell.backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*")
public class AuthController {

    @Autowired
    private UserRepository userRepository;

    // --- ĐĂNG KÝ ---
    @PostMapping("/register")
    public User register(@RequestBody User user) {
        // === SỬA ĐOẠN NÀY ===
        // 1. Nếu Email là chuỗi rỗng "" -> Chuyển thành NULL
        // Để MySQL không báo lỗi trùng lặp khi nhiều người cùng không có email
        if (user.getEmail() != null && user.getEmail().trim().isEmpty()) {
            user.setEmail(null);
        }

        // 2. Kiểm tra Email trùng (Chỉ kiểm tra nếu khác null)
        if (user.getEmail() != null && userRepository.findByEmail(user.getEmail()) != null) {
            throw new RuntimeException("Email này đã được sử dụng!");
        }

        // 3. Kiểm tra Số điện thoại (Bắt buộc)
        if (userRepository.findByPhone(user.getPhone()) != null) {
            throw new RuntimeException("Số điện thoại này đã được đăng ký!");
        }

        // Gán quyền mặc định
        user.setRoleId(2);

        return userRepository.save(user);
    }

    // --- ĐĂNG NHẬP ---
    @PostMapping("/login")
    public User login(@RequestBody Map<String, String> loginData) {
        // Lấy phone thay vì email
        String phone = loginData.get("phone");
        String password = loginData.get("password");

        // Tìm user theo số điện thoại
        User user = userRepository.findByPhone(phone);

        if (user != null && user.getPassword().equals(password)) {
            return user;
        } else {
            throw new RuntimeException("Sai số điện thoại hoặc mật khẩu!");
        }
    }
}