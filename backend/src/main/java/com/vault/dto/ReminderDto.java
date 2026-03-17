package com.vault.dto;

import lombok.*;
import java.time.LocalDate;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ReminderDto {
    private Long id;
    private String title;
    private LocalDate reminderDate;
    private String description;
}
