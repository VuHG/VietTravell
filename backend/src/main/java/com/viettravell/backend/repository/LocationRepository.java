package com.viettravell.backend.repository;

import com.viettravell.backend.entity.Location;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface LocationRepository extends JpaRepository<Location, Integer> {
    // JpaRepository đã có sẵn các hàm cơ bản: findAll(), findById(), save()...
    // Bạn không cần viết gì thêm trừ khi muốn tìm kiếm nâng cao sau này.
}