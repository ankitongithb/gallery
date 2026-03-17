package com.vault.repository;

import com.vault.entity.PersonalInfo;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface PersonalInfoRepository extends JpaRepository<PersonalInfo, Long> {
    List<PersonalInfo> findByUserId(Long userId);
    Optional<PersonalInfo> findByIdAndUserId(Long id, Long userId);
}
