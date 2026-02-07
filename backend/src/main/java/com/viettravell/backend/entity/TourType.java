package com.viettravell.backend.entity;
import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name = "tour_types")
@Data
public class TourType {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;
    private String name;
}