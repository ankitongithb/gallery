package com.vault.dto;

import lombok.*;
import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class DocumentResponse {
    private Long id;
    private String title;
    private String category;
    private String imageUrl;
    private LocalDateTime uploadDate;
}
