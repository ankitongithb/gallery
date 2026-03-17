package com.vault.controller;

import com.vault.dto.NoteDto;
import com.vault.repository.UserRepository;
import com.vault.service.NoteService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/notes")
@RequiredArgsConstructor
public class NoteController {

    private final NoteService noteService;
    private final UserRepository userRepository;

    private Long getUserId(UserDetails ud) {
        return userRepository.findByEmail(ud.getUsername()).orElseThrow().getId();
    }

    @GetMapping
    public ResponseEntity<List<NoteDto>> getAll(@AuthenticationPrincipal UserDetails ud) {
        return ResponseEntity.ok(noteService.getAll(getUserId(ud)));
    }

    @PostMapping
    public ResponseEntity<NoteDto> create(
            @AuthenticationPrincipal UserDetails ud,
            @RequestBody NoteDto dto
    ) {
        return ResponseEntity.ok(noteService.create(getUserId(ud), dto));
    }

    @PutMapping("/{id}")
    public ResponseEntity<NoteDto> update(
            @AuthenticationPrincipal UserDetails ud,
            @PathVariable Long id,
            @RequestBody NoteDto dto
    ) {
        return ResponseEntity.ok(noteService.update(getUserId(ud), id, dto));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@AuthenticationPrincipal UserDetails ud, @PathVariable Long id) {
        noteService.delete(getUserId(ud), id);
        return ResponseEntity.noContent().build();
    }
}
