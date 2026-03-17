package com.vault.controller;

import com.vault.dto.PersonalInfoDto;
import com.vault.repository.UserRepository;
import com.vault.service.PersonalInfoService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/personal-info")
@RequiredArgsConstructor
public class PersonalInfoController {

    private final PersonalInfoService service;
    private final UserRepository userRepository;

    private Long getUserId(UserDetails ud) {
        return userRepository.findByEmail(ud.getUsername()).orElseThrow().getId();
    }

    @GetMapping
    public ResponseEntity<List<PersonalInfoDto>> getAll(@AuthenticationPrincipal UserDetails ud) {
        return ResponseEntity.ok(service.getAll(getUserId(ud)));
    }

    @PostMapping
    public ResponseEntity<PersonalInfoDto> create(
            @AuthenticationPrincipal UserDetails ud,
            @RequestBody PersonalInfoDto dto
    ) {
        return ResponseEntity.ok(service.create(getUserId(ud), dto));
    }

    @PutMapping("/{id}")
    public ResponseEntity<PersonalInfoDto> update(
            @AuthenticationPrincipal UserDetails ud,
            @PathVariable Long id,
            @RequestBody PersonalInfoDto dto
    ) {
        return ResponseEntity.ok(service.update(getUserId(ud), id, dto));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@AuthenticationPrincipal UserDetails ud, @PathVariable Long id) {
        service.delete(getUserId(ud), id);
        return ResponseEntity.noContent().build();
    }
}
