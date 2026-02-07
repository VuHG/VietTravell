package com.viettravell.backend.entity;

import java.io.Serializable;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class FavoriteId implements Serializable {
    private Integer user; // Tên phải khớp với tên biến ManyToOne ở Entity dưới
    private Integer tour;
}