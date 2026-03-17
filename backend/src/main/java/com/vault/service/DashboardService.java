package com.vault.service;

import com.vault.dto.DashboardResponse;
import com.vault.entity.User;
import com.vault.repository.UserRepository;
import org.springframework.stereotype.Service;

@Service
public class DashboardService {

    private final UserRepository userRepository;
    private final DocumentService documentService;
    private final NoteService noteService;
    private final ReminderService reminderService;

    public DashboardService(UserRepository userRepository, DocumentService documentService, 
                            NoteService noteService, ReminderService reminderService) {
        this.userRepository = userRepository;
        this.documentService = documentService;
        this.noteService = noteService;
        this.reminderService = reminderService;
    }

    public DashboardResponse getDashboard(Long userId) {
        User user = userRepository.findById(userId).orElseThrow();

        return DashboardResponse.builder()
                .totalDocuments(documentService.countByUserId(userId))
                .totalNotes(noteService.countByUserId(userId))
                .totalReminders(reminderService.countByUserId(userId))
                .userName(user.getName())
                .userEmail(user.getEmail())
                .upcomingReminders(reminderService.getUpcoming(userId, 30))
                .build();
    }
}
