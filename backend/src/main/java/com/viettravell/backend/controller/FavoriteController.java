package com.viettravell.backend.controller;

import com.viettravell.backend.entity.Favorite;
import com.viettravell.backend.entity.Tour;
import com.viettravell.backend.entity.User;
import com.viettravell.backend.repository.FavoriteRepository;
import com.viettravell.backend.repository.TourRepository;
import com.viettravell.backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/favorites")
@CrossOrigin(origins = "*")
public class FavoriteController {

    @Autowired
    private FavoriteRepository favoriteRepository;
    @Autowired
    private UserRepository userRepository;
    @Autowired
    private TourRepository tourRepository;

    // 1. API: Kiểm tra trạng thái (User có thích tour này không?)
    @GetMapping("/check")
    public boolean checkFavorite(@RequestParam Integer userId, @RequestParam Integer tourId) {
        User user = userRepository.findById(userId).orElse(null);
        Tour tour = tourRepository.findById(tourId).orElse(null);

        if (user != null && tour != null) {
            Favorite fav = favoriteRepository.findByUserAndTour(user, tour);
            return fav != null; // Trả về true nếu đã thích
        }
        return false;
    }

    @GetMapping("/user/{userId}")
    public List<Tour> getFavoritesByUser(@PathVariable Integer userId) {
        // 1. Lấy ra danh sách Favorite (bảng trung gian)
        List<Favorite> favorites = favoriteRepository.findByUserId(userId);

        // 2. Trích xuất ra danh sách Tour từ danh sách Favorite
        return favorites.stream()
                .map(Favorite::getTour)
                .collect(Collectors.toList());
    }

    // 2. API: Toggle (Thêm hoặc Xóa yêu thích)
    @PostMapping("/toggle")
    public String toggleFavorite(@RequestBody Map<String, Integer> payload) {
        Integer uId = payload.get("userId");
        Integer tId = payload.get("tourId");

        System.out.println("Nhận yêu cầu thích: User " + uId + " - Tour " + tId);

        User user = userRepository.findById(uId).orElseThrow();
        Tour tour = tourRepository.findById(tId).orElseThrow();

        Favorite fav = favoriteRepository.findByUserAndTour(user, tour);
        if (fav != null) {
            favoriteRepository.delete(fav);
            return "REMOVED";
        } else {
            Favorite newFav = new Favorite();
            newFav.setUser(user);
            newFav.setTour(tour);
            favoriteRepository.save(newFav);
            return "ADDED";
        }
    }

    // URL: /api/favorites/count?userId=1
    @GetMapping("/count")
    public long getFavoriteCount(@RequestParam Integer userId) {
        return favoriteRepository.countByUserId(userId);
    }
}