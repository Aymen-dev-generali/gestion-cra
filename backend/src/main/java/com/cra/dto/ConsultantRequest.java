package com.cra.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import lombok.Data;

import java.util.UUID;

@Data
public class ConsultantRequest {
    @NotBlank
    private String name;
    @Email @NotBlank
    private String email;
    private String phone;
    private UUID userId;
    private boolean active = true;
}
