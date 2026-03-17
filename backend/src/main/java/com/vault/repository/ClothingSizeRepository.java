package com.vault.repository;

import com.vault.entity.ClothingSize;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface ClothingSizeRepository extends JpaRepository<ClothingSize, Long> {
    Optional<ClothingSize> findByUserId(Long userId);
}
