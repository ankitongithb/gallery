package com.vault.controller;

import com.vault.dto.DocumentResponse;
import com.vault.repository.UserRepository;
import com.vault.service.DocumentService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;

@RestController
@RequestMapping("/api/documents")
@RequiredArgsConstructor
public class DocumentController {

    private final DocumentService documentService;
    private final UserRepository userRepository;

    private Long getUserId(UserDetails userDetails) {
        return userRepository.findByEmail(userDetails.getUsername()).orElseThrow().getId();
    }

    @GetMapping
    public ResponseEntity<List<DocumentResponse>> getAll(@AuthenticationPrincipal UserDetails userDetails) {
        return ResponseEntity.ok(documentService.getAll(getUserId(userDetails)));
    }

    @PostMapping
    public ResponseEntity<DocumentResponse> upload(
            @AuthenticationPrincipal UserDetails userDetails,
            @RequestParam("title") String title,
            @RequestParam(value = "category", required = false) String category,
            @RequestParam("file") MultipartFile file
    ) throws IOException {
        return ResponseEntity.ok(documentService.upload(getUserId(userDetails), title, category, file));
    }

    @PutMapping("/{id}")
    public ResponseEntity<DocumentResponse> update(
            @AuthenticationPrincipal UserDetails userDetails,
            @PathVariable Long id,
            @RequestParam("title") String title,
            @RequestParam(value = "category", required = false) String category
    ) {
        return ResponseEntity.ok(documentService.update(getUserId(userDetails), id, title, category));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(
            @AuthenticationPrincipal UserDetails userDetails,
            @PathVariable Long id
    ) {
        documentService.delete(getUserId(userDetails), id);
        return ResponseEntity.noContent().build();
    }
}
