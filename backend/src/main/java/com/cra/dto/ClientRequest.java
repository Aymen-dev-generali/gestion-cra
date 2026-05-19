package com.cra.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class ClientRequest {
    @NotBlank
    private String name;
    private String contactName;
    private String contactEmail;
    private String address;
    private boolean active = true;
}
