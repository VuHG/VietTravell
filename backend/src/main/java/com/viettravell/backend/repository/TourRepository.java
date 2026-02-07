package com.viettravell.backend.repository;

import com.viettravell.backend.entity.Tour;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface TourRepository extends JpaRepository<Tour, Integer> {

    // 1. Tìm tour đang giảm giá (cho trang Khuyến mãi)
    List<Tour> findBySalePriceNotNull();

    // 2. Tìm tour theo danh mục (cho trang Trong nước/Nước ngoài)
    List<Tour> findByCategoryId(Integer categoryId);

    // 3. TÌM KIẾM TỔNG HỢP (SEARCH ALL)
    // Bao gồm: Tên tour (Header), Danh mục (Page), và các bộ lọc (FilterBar)
    @Query("SELECT t FROM Tour t WHERE " +
            "(:title IS NULL OR t.title LIKE :title) AND " +                 // Tìm theo tên (Header)
            "(:categoryId IS NULL OR t.categoryId = :categoryId) AND " +     // Tìm theo danh mục (Trang)
            "(:locationId IS NULL OR t.location.id = :locationId) AND " +    // Tìm theo địa điểm (Filter)
            "(:typeId IS NULL OR t.tourType.id = :typeId) AND " +            // Tìm theo loại hình (Filter)
            "(:maxPrice IS NULL OR t.price <= :maxPrice) AND " +             // Tìm theo giá (Filter)
            "(:departure IS NULL OR t.departure LIKE :departure) AND " +     // Tìm nơi khởi hành (Filter)
            "(:duration IS NULL OR t.duration LIKE :duration)")              // Tìm thời lượng (Filter)
    List<Tour> searchTours(
            @Param("title") String title,
            @Param("categoryId") Integer categoryId,
            @Param("locationId") Integer locationId,
            @Param("typeId") Integer typeId,
            @Param("maxPrice") Double maxPrice,
            @Param("departure") String departure,
            @Param("duration") String duration
    );
}