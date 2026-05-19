package com.cra.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.UUID;

@Data
public class MissionRequest {
    @NotBlank
    private String title;
    @NotNull
    private UUID consultantId;
    @NotNull
    private UUID clientId;
    @NotNull
    private LocalDate startDate;
    private LocalDate endDate;
    private BigDecimal tjm;
    private boolean active = true;
}
