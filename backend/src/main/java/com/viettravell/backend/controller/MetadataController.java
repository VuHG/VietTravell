package com.viettravell.backend.controller;

import com.viettravell.backend.entity.Location;
import com.viettravell.backend.entity.TourType;
import com.viettravell.backend.repository.LocationRepository;
import com.viettravell.backend.repository.TourTypeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/meta")
@CrossOrigin(origins = "*") // Cho phép Frontend gọi vào
public class MetadataController {

    @Autowired
    private LocationRepository locationRepo;

    @Autowired
    private TourTypeRepository tourTypeRepo;

    // API lấy danh sách Địa điểm
    @GetMapping("/locations")
    public List<Location> getLocations() {
        // Bạn đã gõ sai 'reurn' ở đây, sửa lại thành 'return' là hết lỗi
        return locationRepo.findAll();
    }

    // API lấy danh sách Loại hình
    @GetMapping("/types")
    public List<TourType> getTypes() {
        return tourTypeRepo.findAll();
    }
}