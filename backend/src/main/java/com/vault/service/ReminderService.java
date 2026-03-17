package com.vault.service;

import com.vault.dto.ReminderDto;
import com.vault.entity.Reminder;
import com.vault.entity.User;
import com.vault.repository.ReminderRepository;
import com.vault.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ReminderService {

    private final ReminderRepository reminderRepository;
    private final UserRepository userRepository;

    public List<ReminderDto> getAll(Long userId) {
        return reminderRepository.findByUserIdOrderByReminderDateAsc(userId).stream()
                .map(this::toDto).collect(Collectors.toList());
    }

    public List<ReminderDto> getUpcoming(Long userId, int days) {
        LocalDate today = LocalDate.now();
        LocalDate future = today.plusDays(days);
        return reminderRepository.findByUserIdAndReminderDateBetweenOrderByReminderDateAsc(userId, today, future)
                .stream().map(this::toDto).collect(Collectors.toList());
    }

    public ReminderDto create(Long userId, ReminderDto dto) {
        User user = userRepository.findById(userId).orElseThrow();
        Reminder reminder = Reminder.builder()
                .user(user)
                .title(dto.getTitle())
                .reminderDate(dto.getReminderDate())
                .description(dto.getDescription())
                .build();
        return toDto(reminderRepository.save(reminder));
    }

    public ReminderDto update(Long userId, Long reminderId, ReminderDto dto) {
        Reminder reminder = reminderRepository.findByIdAndUserId(reminderId, userId)
                .orElseThrow(() -> new RuntimeException("Reminder not found"));
        reminder.setTitle(dto.getTitle());
        reminder.setReminderDate(dto.getReminderDate());
        reminder.setDescription(dto.getDescription());
        return toDto(reminderRepository.save(reminder));
    }

    public void delete(Long userId, Long reminderId) {
        Reminder reminder = reminderRepository.findByIdAndUserId(reminderId, userId)
                .orElseThrow(() -> new RuntimeException("Reminder not found"));
        reminderRepository.delete(reminder);
    }

    public long countByUserId(Long userId) {
        return reminderRepository.countByUserId(userId);
    }

    private ReminderDto toDto(Reminder r) {
        return ReminderDto.builder()
                .id(r.getId())
                .title(r.getTitle())
                .reminderDate(r.getReminderDate())
                .description(r.getDescription())
                .build();
    }
}
