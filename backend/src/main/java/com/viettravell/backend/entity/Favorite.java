package com.viettravell.backend.entity;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name = "favorites")
@IdClass(FavoriteId.class) // Dùng lớp ID tổng hợp
@Data
public class Favorite {
    @Id
    @ManyToOne
    @JoinColumn(name = "user_id") // Khớp chính xác cột user_id
    private User user;

    @Id
    @ManyToOne
    @JoinColumn(name = "tour_id") // Khớp chính xác cột tour_id
    private Tour tour;
}