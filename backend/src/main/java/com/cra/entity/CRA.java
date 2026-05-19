package com.cra.entity;

import jakarta.persistence.*;
import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(name = "cra", uniqueConstraints = {
    @UniqueConstraint(columnNames = {"consultant_id", "week_start"})
})
@Data
public class CRA {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "consultant_id", nullable = false)
    private Consultant consultant;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "mission_id", nullable = false)
    private Mission mission;

    @Column(name = "week_start", nullable = false)
    private LocalDate weekStart;

    @Column(name = "days_worked", nullable = false, precision = 3, scale = 1)
    private BigDecimal daysWorked;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private CRAStatus status = CRAStatus.PENDING;

    @Column(name = "submitted_at")
    private LocalDateTime submittedAt;

    private String comment;
}