package com.viettravell.backend.service;

import com.viettravell.backend.entity.Tour;
import com.viettravell.backend.repository.TourRepository;
import org.springframework.beans.factory.annotation.Autowired; // Cần thiết để nối dây
import org.springframework.stereotype.Service;
import java.util.List;

@Service // 1. Báo cho Spring biết đây là lớp xử lý logic
public class TourService {

    @Autowired // 2. "Nối dây điện" từ Repository vào Service
    private TourRepository tourRepository;

    public List<Tour> getAllTours() {
        return tourRepository.findAll();
    }

    // Đây là hàm bạn đang viết và bị lỗi
    public Tour getTourById(Integer id) {
        // findById sẽ trả về một Optional, .orElse(null) giúp trả về null nếu không tìm thấy
        return tourRepository.findById(id).orElse(null);
    }
}