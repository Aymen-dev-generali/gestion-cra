package com.cra.controller;

import com.cra.repository.ClientRepository;
import com.cra.repository.CRARepository;
import com.cra.repository.ConsultantRepository;
import com.cra.repository.MissionRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.time.DayOfWeek;
import java.time.LocalDate;
import java.time.temporal.TemporalAdjusters;
import java.util.Map;

@RestController
@RequestMapping("/api/dashboard")
@RequiredArgsConstructor
public class DashboardController {

    private final ConsultantRepository consultantRepository;
    private final ClientRepository clientRepository;
    private final MissionRepository missionRepository;
    private final CRARepository craRepository;

    @GetMapping
    public Map<String, Object> getDashboard() {
        LocalDate monday = LocalDate.now().with(TemporalAdjusters.previousOrSame(DayOfWeek.MONDAY));

        long activeConsultants = consultantRepository.findByActiveTrue().size();
        long activeClients = clientRepository.findByActiveTrue().size();
        long activeMissions = missionRepository.findByActiveTrue().size();
        long craThisWeek = craRepository.findByWeekStart(monday).size();
        long pendingCRA = activeConsultants - craThisWeek;

        return Map.of(
            "activeConsultants", activeConsultants,
            "activeClients", activeClients,
            "activeMissions", activeMissions,
            "craSubmittedThisWeek", craThisWeek,
            "pendingCRAThisWeek", Math.max(0, pendingCRA),
            "currentWeek", monday.toString()
        );
    }
}
