package com.vault.service;

import com.vault.dto.NoteDto;
import com.vault.entity.Note;
import com.vault.entity.User;
import com.vault.repository.NoteRepository;
import com.vault.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class NoteService {

    private final NoteRepository noteRepository;
    private final UserRepository userRepository;

    public List<NoteDto> getAll(Long userId) {
        return noteRepository.findByUserIdOrderByCreatedAtDesc(userId).stream()
                .map(this::toDto).collect(Collectors.toList());
    }

    public NoteDto create(Long userId, NoteDto dto) {
        User user = userRepository.findById(userId).orElseThrow();
        Note note = Note.builder()
                .user(user)
                .title(dto.getTitle())
                .description(dto.getDescription())
                .build();
        return toDto(noteRepository.save(note));
    }

    public NoteDto update(Long userId, Long noteId, NoteDto dto) {
        Note note = noteRepository.findByIdAndUserId(noteId, userId)
                .orElseThrow(() -> new RuntimeException("Note not found"));
        note.setTitle(dto.getTitle());
        note.setDescription(dto.getDescription());
        return toDto(noteRepository.save(note));
    }

    public void delete(Long userId, Long noteId) {
        Note note = noteRepository.findByIdAndUserId(noteId, userId)
                .orElseThrow(() -> new RuntimeException("Note not found"));
        noteRepository.delete(note);
    }

    public long countByUserId(Long userId) {
        return noteRepository.findByUserIdOrderByCreatedAtDesc(userId).size();
    }

    private NoteDto toDto(Note n) {
        return NoteDto.builder()
                .id(n.getId())
                .title(n.getTitle())
                .description(n.getDescription())
                .createdAt(n.getCreatedAt())
                .build();
    }
}
