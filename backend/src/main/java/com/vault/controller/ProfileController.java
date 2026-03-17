package com.vault.controller;

import com.vault.dto.AuthResponse;
import com.vault.entity.User;
import com.vault.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/profile")
@RequiredArgsConstructor
public class ProfileController {

    private final UserRepository userRepository;

    @GetMapping
    public ResponseEntity<AuthResponse> getProfile(@AuthenticationPrincipal UserDetails ud) {
        User user = userRepository.findByEmail(ud.getUsername()).orElseThrow();
        return ResponseEntity.ok(new AuthResponse(null, user.getName(), user.getEmail(), user.getId()));
    }

    @PutMapping
    public ResponseEntity<AuthResponse> updateProfile(
            @AuthenticationPrincipal UserDetails ud,
            @RequestBody Map<String, String> body
    ) {
        User user = userRepository.findByEmail(ud.getUsername()).orElseThrow();
        if (body.containsKey("name")) user.setName(body.get("name"));
        userRepository.save(user);
        return ResponseEntity.ok(new AuthResponse(null, user.getName(), user.getEmail(), user.getId()));
    }
}
