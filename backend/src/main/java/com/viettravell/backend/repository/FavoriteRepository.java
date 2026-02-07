package com.viettravell.backend.repository;

import com.viettravell.backend.entity.Favorite;
import com.viettravell.backend.entity.Tour;
import com.viettravell.backend.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List; // Nhớ import List

@Repository
public interface FavoriteRepository extends JpaRepository<Favorite, Integer> {
    // Tìm xem user này đã thích tour kia chưa
    Favorite findByUserAndTour(User user, Tour tour);
    List<Favorite> findByUserId(Integer userId);
    // Đếm tổng số tour đã like của user
    long countByUserId(Integer userId);
}