package com.viettravell.backend.repository;

import com.viettravell.backend.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface UserRepository extends JpaRepository<User, Integer> {
    // Tìm user để check đăng nhập
    User findByEmail(String email);

    // Check thêm số điện thoại để tránh trùng lặp
    User findByPhone(String phone);
}