package com.viettravell.backend.entity;

import jakarta.persistence.*;
import lombok.*;
import java.util.List;

@Entity
@Table(name = "tours")
@Data
public class Tour {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    private String title;
    private String image;

    // --- ĐÃ XÓA DÒNG String location CŨ Ở ĐÂY ---

    // Thêm nullable = false để đảm bảo luôn có giá
    @Column(nullable = false)
    private Double price;

    private String duration;
    private String departure;
    private String transport;

    // Dùng cho: Trong nước (1) / Nước ngoài (2)
    @Column(name = "category_id")
    private Integer categoryId;

    // ==========================================
    // PHẦN 1: CÁC LIÊN KẾT (RELATIONSHIPS)
    // ==========================================

    // 1. Liên kết Location (MỚI: Thay thế cho String location cũ)
    // Dùng cho: Đà Nẵng, Hà Nội, Sapa...
    @ManyToOne
    @JoinColumn(name = "location_id")
    private Location location;

    // 2. Liên kết TourType (MỚI)
    // Dùng cho: Nghỉ dưỡng, Khám phá, Mạo hiểm...
    @ManyToOne
    @JoinColumn(name = "tour_type_id")
    private TourType tourType;

    // 3. Danh sách lịch trình
    @OneToMany(mappedBy = "tour", cascade = CascadeType.ALL, fetch = FetchType.EAGER)
    @EqualsAndHashCode.Exclude
    @ToString.Exclude
    private List<TourSchedule> schedules;

    // 4. Danh sách ảnh chi tiết
    @OneToMany(mappedBy = "tour", cascade = CascadeType.ALL, fetch = FetchType.EAGER)
    @EqualsAndHashCode.Exclude
    @ToString.Exclude
    private List<TourImage> galleryImages;

    // 5. Danh sách Voucher
    @ManyToMany(fetch = FetchType.EAGER)
    @JoinTable(
            name = "tour_vouchers",
            joinColumns = @JoinColumn(name = "tour_id"),
            inverseJoinColumns = @JoinColumn(name = "voucher_id")
    )
    @EqualsAndHashCode.Exclude
    @ToString.Exclude
    private List<Voucher> vouchers;

    // ==========================================
    // PHẦN 2: CẤU TRÚC KHUYẾN MÃI
    // ==========================================

    @Column(name = "discount_value")
    private Double discountValue = 0.0;

    @Column(name = "discount_type")
    private String discountType;

    @Column(name = "sale_price")
    private Double salePrice;

    // ==========================================
    // PHẦN 3: LOGIC TỰ ĐỘNG TÍNH GIÁ
    // ==========================================
    @PrePersist
    @PreUpdate
    public void calculateSalePrice() {
        double currentPrice = (this.price != null) ? this.price : 0.0;
        double totalReduction = 0.0;

        // 1. Tính giảm giá sản phẩm
        if (this.discountValue != null && this.discountValue > 0) {
            if ("PERCENT".equalsIgnoreCase(this.discountType)) {
                totalReduction += currentPrice * (this.discountValue / 100.0);
            } else {
                totalReduction += this.discountValue;
            }
        }

        // 2. Cộng dồn Voucher
        if (this.vouchers != null) {
            for (Voucher v : this.vouchers) {
                if ("PERCENT".equalsIgnoreCase(v.getType())) {
                    totalReduction += currentPrice * (v.getValue() / 100.0);
                } else {
                    totalReduction += v.getValue();
                }
            }
        }

        // 3. Chốt giá cuối
        double finalPrice = currentPrice - totalReduction;
        if (finalPrice < 0) finalPrice = 0;

        if (totalReduction > 0) {
            this.salePrice = finalPrice;
        } else {
            this.salePrice = null;
        }
    }
}