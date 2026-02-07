package com.viettravell.backend.entity;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name = "users")
@Data
public class User {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @Column(name = "full_name") // Khớp với cột full_name trong DB
    private String fullName;

    private String dob; // Ngày sinh (có thể null)

    @Column(nullable = false)
    private String phone; // Bắt buộc phải có

    private String email;

    private String password;

    @Column(name = "role_id") // Khớp với cột role_id trong DB
    private Integer roleId; // Dùng số nguyên (ví dụ: 2 = Khách hàng)
}