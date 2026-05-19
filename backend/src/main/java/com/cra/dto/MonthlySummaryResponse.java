package com.cra.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

import java.math.BigDecimal;
import java.util.UUID;

@Data
@AllArgsConstructor
public class MonthlySummaryResponse {
    private UUID clientId;
    private String clientName;
    private String consultantName;
    private BigDecimal totalDays;
    private BigDecimal tjm;
    private BigDecimal totalAmount;
    private String month;
}
