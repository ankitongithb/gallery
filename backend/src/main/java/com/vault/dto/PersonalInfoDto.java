package com.vault.dto;

import lombok.*;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class PersonalInfoDto {
    private Long id;
    private String label;
    private String value;
}
