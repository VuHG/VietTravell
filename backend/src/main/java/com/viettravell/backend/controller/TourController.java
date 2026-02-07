package com.viettravell.backend.controller;

import com.viettravell.backend.entity.Tour;
import com.viettravell.backend.repository.TourRepository;
import com.viettravell.backend.service.TourService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/tours")
@CrossOrigin(origins = "*") // Cho phép Frontend gọi API thoải mái
public class TourController {

    @Autowired
    private TourService tourService;

    @Autowired
    private TourRepository tourRepository;

    // === 1. LẤY DANH SÁCH TOUR (CÓ PHÂN TRANG) ===
    // Sửa lại: Chỉ giữ 1 hàm này để tránh lỗi trùng đường dẫn
    @GetMapping
    public Page<Tour> getAllTours(
            @RequestParam(defaultValue = "0") int page, // Trang số mấy (bắt đầu từ 0)
            @RequestParam(defaultValue = "12") int size // Lấy bao nhiêu cái
    ) {
        // Tạo đối tượng phân trang (Sắp xếp theo ID mới nhất lên đầu)
        Pageable pageable = PageRequest.of(page, size, Sort.by("id").descending());

        // Trả về đối tượng Page (gồm content list + thông tin số trang)
        return tourRepository.findAll(pageable);
    }

    // === 2. Lấy chi tiết 1 tour ===
    @GetMapping("/{id}")
    public Tour getTour(@PathVariable Integer id) {
        return tourService.getTourById(id);
    }

    // === 3. Lấy tour khuyến mãi ===
    @GetMapping("/promotions")
    public List<Tour> getPromotionalTours() {
        return tourRepository.findBySalePriceNotNull();
    }

    // === 4. Lấy tour theo danh mục ===
    @GetMapping("/category/{id}")
    public List<Tour> getToursByCategory(@PathVariable Integer id) {
        return tourRepository.findByCategoryId(id);
    }

    // === 5. API TÌM KIẾM "ALL-IN-ONE" ===
    @GetMapping("/search")
    public List<Tour> searchTours(
            @RequestParam(required = false) String keyword,
            @RequestParam(required = false) Integer categoryId,
            @RequestParam(required = false) Integer locationId,
            @RequestParam(required = false) Integer typeId,
            @RequestParam(required = false) String departure,
            @RequestParam(required = false) Double maxPrice,
            @RequestParam(required = false) String duration
    ) {
        // Xử lý chuỗi tìm kiếm (Thêm dấu %)
        String title = (keyword != null && !keyword.trim().isEmpty()) ? "%" + keyword.trim() + "%" : null;
        String departureLike = (departure != null && !departure.trim().isEmpty()) ? "%" + departure.trim() + "%" : null;
        String durationLike = (duration != null && !duration.trim().isEmpty()) ? "%" + duration.trim() + "%" : null;

        return tourRepository.searchTours(
                title,
                categoryId,
                locationId,
                typeId,
                maxPrice,
                departureLike,
                durationLike
        );
    }
}