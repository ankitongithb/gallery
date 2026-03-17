package com.vault.config;

import com.cloudinary.Cloudinary;
import com.cloudinary.utils.ObjectUtils;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class CloudinaryConfig {

    @Bean
    public Cloudinary cloudinary() {
        return new Cloudinary(ObjectUtils.asMap(
                "cloud_name", "dyj2q1dnd",
                "api_key", "543953189292369",
                "api_secret", "JRxp8lblgIcfqzXnSKn4U-G_sGA"
        ));
    }
}
