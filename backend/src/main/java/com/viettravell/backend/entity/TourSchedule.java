package com.viettravell.backend.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "tour_schedules")
@Data
public class TourSchedule {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @Column(name = "day_number")
    private Integer dayNumber;

    private String title;

    @Column(columnDefinition = "TEXT")
    private String description;

    // === SỬA ĐOẠN NÀY ===
    @ManyToOne
    @JoinColumn(name = "tour_id", nullable = false)
    @JsonIgnore // <--- BẮT BUỘC PHẢI CÓ: Để API không in ngược lại Tour
    @EqualsAndHashCode.Exclude
    @ToString.Exclude
    private Tour tour;
}