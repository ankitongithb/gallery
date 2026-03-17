package com.vault.service;

import com.vault.dto.ClothingSizeDto;
import com.vault.entity.ClothingSize;
import com.vault.entity.User;
import com.vault.repository.ClothingSizeRepository;
import com.vault.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
@RequiredArgsConstructor
public class ClothingSizeService {

    private final ClothingSizeRepository repository;
    private final UserRepository userRepository;

    public ClothingSizeDto get(Long userId) {
        return repository.findByUserId(userId).map(this::toDto).orElse(null);
    }

    public ClothingSizeDto save(Long userId, ClothingSizeDto dto) {
        User user = userRepository.findById(userId).orElseThrow();
        Optional<ClothingSize> existing = repository.findByUserId(userId);

        ClothingSize size = existing.orElse(new ClothingSize());
        size.setUser(user);
        size.setShirtSize(dto.getShirtSize());
        size.setTShirtSize(dto.getTShirtSize());
        size.setJacketSize(dto.getJacketSize());
        size.setPantWaist(dto.getPantWaist());
        size.setPantLength(dto.getPantLength());
        size.setJeansSize(dto.getJeansSize());
        size.setShoeSize(dto.getShoeSize());
        size.setSlipperSize(dto.getSlipperSize());
        size.setBeltSize(dto.getBeltSize());
        size.setCapSize(dto.getCapSize());

        return toDto(repository.save(size));
    }

    private ClothingSizeDto toDto(ClothingSize c) {
        return ClothingSizeDto.builder()
                .id(c.getId())
                .shirtSize(c.getShirtSize())
                .tShirtSize(c.getTShirtSize())
                .jacketSize(c.getJacketSize())
                .pantWaist(c.getPantWaist())
                .pantLength(c.getPantLength())
                .jeansSize(c.getJeansSize())
                .shoeSize(c.getShoeSize())
                .slipperSize(c.getSlipperSize())
                .beltSize(c.getBeltSize())
                .capSize(c.getCapSize())
                .build();
    }
}
