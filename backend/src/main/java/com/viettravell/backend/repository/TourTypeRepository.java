package com.viettravell.backend.repository;

import com.viettravell.backend.entity.TourType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface TourTypeRepository extends JpaRepository<TourType, Integer> {
    // Interface này giúp quản lý bảng tour_types
    // JpaRepository đã lo hết các hàm cơ bản rồi, bạn không cần viết gì thêm.
}