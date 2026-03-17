package com.vault.dto;

import lombok.*;
import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class DashboardResponse {
    private long totalDocuments;
    private long totalNotes;
    private long totalReminders;
    private String userName;
    private String userEmail;
    private List<ReminderDto> upcomingReminders;
}
