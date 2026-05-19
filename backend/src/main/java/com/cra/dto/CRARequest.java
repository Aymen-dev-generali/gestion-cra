package com.cra.dto;

import jakarta.validation.constraints.DecimalMax;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.UUID;

@Data
public class CRARequest {
    @NotNull
    private UUID consultantId;
    @NotNull
    private UUID missionId;
    @NotNull
    private LocalDate weekStart;
    @NotNull
    @DecimalMin("0.5") @DecimalMax("5.0")
    private BigDecimal daysWorked;
    private String comment;
}
