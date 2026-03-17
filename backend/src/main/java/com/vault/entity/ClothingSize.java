package com.vault.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "clothing_sizes")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ClothingSize {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false, unique = true)
    private User user;

    // Top Wear
    private String shirtSize;
    private String tShirtSize;
    private String jacketSize;

    // Bottom Wear
    private String pantWaist;
    private String pantLength;
    private String jeansSize;

    // Footwear
    private String shoeSize;
    private String slipperSize;

    // Accessories
    private String beltSize;
    private String capSize;
}
