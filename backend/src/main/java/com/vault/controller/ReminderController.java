package com.vault.controller;

import com.vault.dto.ReminderDto;
import com.vault.repository.UserRepository;
import com.vault.service.ReminderService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/reminders")
@RequiredArgsConstructor
public class ReminderController {

    private final ReminderService reminderService;
    private final UserRepository userRepository;

    private Long getUserId(UserDetails ud) {
        return userRepository.findByEmail(ud.getUsername()).orElseThrow().getId();
    }

    @GetMapping
    public ResponseEntity<List<ReminderDto>> getAll(@AuthenticationPrincipal UserDetails ud) {
        return ResponseEntity.ok(reminderService.getAll(getUserId(ud)));
    }

    @PostMapping
    public ResponseEntity<ReminderDto> create(
            @AuthenticationPrincipal UserDetails ud,
            @RequestBody ReminderDto dto
    ) {
        return ResponseEntity.ok(reminderService.create(getUserId(ud), dto));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ReminderDto> update(
            @AuthenticationPrincipal UserDetails ud,
            @PathVariable Long id,
            @RequestBody ReminderDto dto
    ) {
        return ResponseEntity.ok(reminderService.update(getUserId(ud), id, dto));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@AuthenticationPrincipal UserDetails ud, @PathVariable Long id) {
        reminderService.delete(getUserId(ud), id);
        return ResponseEntity.noContent().build();
    }
}
