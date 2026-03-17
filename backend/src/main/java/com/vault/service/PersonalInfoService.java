package com.vault.service;

import com.vault.dto.PersonalInfoDto;
import com.vault.entity.PersonalInfo;
import com.vault.entity.User;
import com.vault.repository.PersonalInfoRepository;
import com.vault.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class PersonalInfoService {

    private final PersonalInfoRepository personalInfoRepository;
    private final UserRepository userRepository;

    public List<PersonalInfoDto> getAll(Long userId) {
        return personalInfoRepository.findByUserId(userId).stream()
                .map(this::toDto).collect(Collectors.toList());
    }

    public PersonalInfoDto create(Long userId, PersonalInfoDto dto) {
        User user = userRepository.findById(userId).orElseThrow();
        PersonalInfo info = PersonalInfo.builder()
                .user(user)
                .label(dto.getLabel())
                .value(dto.getValue())
                .build();
        return toDto(personalInfoRepository.save(info));
    }

    public PersonalInfoDto update(Long userId, Long infoId, PersonalInfoDto dto) {
        PersonalInfo info = personalInfoRepository.findByIdAndUserId(infoId, userId)
                .orElseThrow(() -> new RuntimeException("Record not found"));
        info.setLabel(dto.getLabel());
        info.setValue(dto.getValue());
        return toDto(personalInfoRepository.save(info));
    }

    public void delete(Long userId, Long infoId) {
        PersonalInfo info = personalInfoRepository.findByIdAndUserId(infoId, userId)
                .orElseThrow(() -> new RuntimeException("Record not found"));
        personalInfoRepository.delete(info);
    }

    private PersonalInfoDto toDto(PersonalInfo p) {
        return PersonalInfoDto.builder()
                .id(p.getId())
                .label(p.getLabel())
                .value(p.getValue())
                .build();
    }
}
