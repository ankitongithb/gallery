package com.vault.dto;

import lombok.*;

import com.fasterxml.jackson.annotation.JsonProperty;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ClothingSizeDto {
    private Long id;
    private String shirtSize;
    
    @JsonProperty("tShirtSize")
    private String tShirtSize;
    private String jacketSize;
    private String pantWaist;
    private String pantLength;
    private String jeansSize;
    private String shoeSize;
    private String slipperSize;
    private String beltSize;
    private String capSize;
}
