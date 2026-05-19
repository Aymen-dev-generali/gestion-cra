package com.cra.controller;

import com.cra.dto.CRARequest;
import com.cra.dto.MonthlySummaryResponse;
import com.cra.entity.CRA;
import com.cra.service.CRAService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/cra")
@RequiredArgsConstructor
public class CRAController {

    private final CRAService service;

    @GetMapping
    public List<CRA> getAll() {
        return service.getAll();
    }

    @GetMapping("/consultant/{consultantId}")
    public List<CRA> getByConsultant(@PathVariable UUID consultantId) {
        return service.getByConsultant(consultantId);
    }

    @GetMapping("/weekly")
    public List<CRA> getByWeek(@RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate week) {
        return service.getByWeek(week);
    }

    @GetMapping("/monthly-summary")
    public List<MonthlySummaryResponse> getMonthlySummary(@RequestParam String month) {
        return service.getMonthlySummary(month);
    }

    @PostMapping
    public CRA create(@Valid @RequestBody CRARequest req) {
        return service.create(req);
    }
}
