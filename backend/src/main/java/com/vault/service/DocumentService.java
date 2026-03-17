package com.vault.service;

import com.vault.dto.DocumentResponse;
import com.vault.entity.Document;
import com.vault.entity.User;
import com.vault.repository.DocumentRepository;
import com.vault.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class DocumentService {

    private final DocumentRepository documentRepository;
    private final UserRepository userRepository;
    private final CloudinaryService cloudinaryService;

    public List<DocumentResponse> getAll(Long userId) {
        return documentRepository.findByUserId(userId).stream()
                .map(this::toDto)
                .collect(Collectors.toList());
    }

    public DocumentResponse upload(Long userId, String title, String category, MultipartFile file) throws IOException {
        User user = userRepository.findById(userId).orElseThrow();

        // Upload to Cloudinary
        Map<String, Object> uploadResult = cloudinaryService.upload(file);
        String imageUrl = (String) uploadResult.get("secure_url");
        String publicId = (String) uploadResult.get("public_id");

        Document document = Document.builder()
                .user(user)
                .title(title)
                .category(category)
                .imageUrl(imageUrl)
                .publicId(publicId)
                .build();

        Document saved = documentRepository.save(document);
        return toDto(saved);
    }

    public DocumentResponse update(Long userId, Long docId, String title, String category) {
        Document doc = documentRepository.findByIdAndUserId(docId, userId)
                .orElseThrow(() -> new RuntimeException("Document not found"));
        doc.setTitle(title);
        if (category != null) doc.setCategory(category);
        return toDto(documentRepository.save(doc));
    }

    public void delete(Long userId, Long docId) {
        Document doc = documentRepository.findByIdAndUserId(docId, userId)
                .orElseThrow(() -> new RuntimeException("Document not found"));

        // Delete from Cloudinary
        if (doc.getPublicId() != null) {
            try {
                cloudinaryService.delete(doc.getPublicId());
            } catch (IOException ignored) {}
        }

        documentRepository.delete(doc);
    }

    public long countByUserId(Long userId) {
        return documentRepository.findByUserId(userId).size();
    }

    private DocumentResponse toDto(Document d) {
        return DocumentResponse.builder()
                .id(d.getId())
                .title(d.getTitle())
                .category(d.getCategory())
                .imageUrl(d.getImageUrl())
                .uploadDate(d.getUploadDate())
                .build();
    }
}
