package com.vault.controller;

import com.vault.dto.ClothingSizeDto;
import com.vault.repository.UserRepository;
import com.vault.service.ClothingSizeService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/clothing-sizes")
@RequiredArgsConstructor
public class ClothingSizeController {

    private final ClothingSizeService service;
    private final UserRepository userRepository;

    private Long getUserId(UserDetails ud) {
        return userRepository.findByEmail(ud.getUsername()).orElseThrow().getId();
    }

    @GetMapping
    public ResponseEntity<ClothingSizeDto> get(@AuthenticationPrincipal UserDetails ud) {
        ClothingSizeDto dto = service.get(getUserId(ud));
        return dto != null ? ResponseEntity.ok(dto) : ResponseEntity.noContent().build();
    }

    @PostMapping
    public ResponseEntity<ClothingSizeDto> save(
            @AuthenticationPrincipal UserDetails ud,
            @RequestBody ClothingSizeDto dto
    ) {
        return ResponseEntity.ok(service.save(getUserId(ud), dto));
    }
}
