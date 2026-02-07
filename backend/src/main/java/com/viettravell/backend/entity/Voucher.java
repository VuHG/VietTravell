package com.viettravell.backend.entity;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name = "vouchers")
@Data
public class Voucher {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    private String code;  // Mã giảm giá
    private Double value; // Giá trị
    private String type;  // "AMOUNT" hoặc "PERCENT"
}