package com.cra.service;

import com.cra.dto.CRARequest;
import com.cra.dto.MonthlySummaryResponse;
import com.cra.entity.CRA;
import com.cra.entity.CRAStatus;
import com.cra.entity.Mission;
import com.cra.repository.CRARepository;
import com.cra.repository.ConsultantRepository;
import com.cra.repository.MissionRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.YearMonth;
import java.time.temporal.TemporalAdjusters;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class CRAService {

    private final CRARepository craRepository;
    private final ConsultantRepository consultantRepository;
    private final MissionRepository missionRepository;

    public List<CRA> getAll() {
        return craRepository.findAll();
    }

    public List<CRA> getByConsultant(UUID consultantId) {
        return craRepository.findByConsultantId(consultantId);
    }

    public List<CRA> getByWeek(LocalDate weekStart) {
        return craRepository.findByWeekStart(weekStart);
    }

    public CRA create(CRARequest req) {
        LocalDate monday = req.getWeekStart().with(TemporalAdjusters.previousOrSame(java.time.DayOfWeek.MONDAY));

        CRA cra = craRepository.findByConsultantIdAndWeekStart(req.getConsultantId(), monday)
                .orElse(new CRA());

        cra.setConsultant(consultantRepository.findById(req.getConsultantId())
                .orElseThrow(() -> new RuntimeException("Consultant non trouvé")));
        cra.setMission(missionRepository.findById(req.getMissionId())
                .orElseThrow(() -> new RuntimeException("Mission non trouvée")));
        cra.setWeekStart(monday);
        cra.setDaysWorked(req.getDaysWorked());
        cra.setComment(req.getComment());
        cra.setStatus(CRAStatus.SUBMITTED);
        cra.setSubmittedAt(LocalDateTime.now());

        return craRepository.save(cra);
    }

    public List<MonthlySummaryResponse> getMonthlySummary(String month) {
        YearMonth yearMonth = YearMonth.parse(month);
        LocalDate start = yearMonth.atDay(1);
        LocalDate end = yearMonth.atEndOfMonth();

        List<CRA> cras = craRepository.findByWeekStartBetween(start, end);

        Map<String, List<CRA>> grouped = cras.stream()
                .filter(c -> c.getStatus() == CRAStatus.SUBMITTED)
                .collect(Collectors.groupingBy(c ->
                        c.getMission().getClient().getId() + "-" + c.getConsultant().getId()));

        List<MonthlySummaryResponse> summaries = new ArrayList<>();
        grouped.forEach((key, list) -> {
            CRA first = list.get(0);
            Mission mission = first.getMission();
            BigDecimal totalDays = list.stream()
                    .map(CRA::getDaysWorked)
                    .reduce(BigDecimal.ZERO, BigDecimal::add);
            BigDecimal tjm = mission.getTjm() != null ? mission.getTjm() : BigDecimal.ZERO;
            BigDecimal totalAmount = totalDays.multiply(tjm);

            summaries.add(new MonthlySummaryResponse(
                    mission.getClient().getId(),
                    mission.getClient().getName(),
                    first.getConsultant().getName(),
                    totalDays,
                    tjm,
                    totalAmount,
                    month
            ));
        });

        return summaries;
    }
}
