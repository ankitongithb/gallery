package com.vault.repository;

import com.vault.entity.Reminder;
import org.springframework.data.jpa.repository.JpaRepository;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

public interface ReminderRepository extends JpaRepository<Reminder, Long> {
    List<Reminder> findByUserIdOrderByReminderDateAsc(Long userId);
    Optional<Reminder> findByIdAndUserId(Long id, Long userId);
    List<Reminder> findByUserIdAndReminderDateBetweenOrderByReminderDateAsc(Long userId, LocalDate start, LocalDate end);
    long countByUserId(Long userId);
}
