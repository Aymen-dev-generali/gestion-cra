package com.cra.service;

import com.cra.dto.MonthlySummaryResponse;
import com.cra.entity.Consultant;
import com.cra.entity.CRAStatus;
import com.cra.repository.ConsultantRepository;
import com.cra.repository.CRARepository;
import com.cra.repository.MissionRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

import java.time.DayOfWeek;
import java.time.LocalDate;
import java.time.YearMonth;
import java.time.format.DateTimeFormatter;
import java.time.temporal.TemporalAdjusters;
import java.util.List;

@Slf4j
@Service
@RequiredArgsConstructor
public class SchedulerService {

    private final ConsultantRepository consultantRepository;
    private final CRARepository craRepository;
    private final MissionRepository missionRepository;
    private final EmailService emailService;
    private final CRAService craService;

    @Value("${manager.email}")
    private String managerEmail;

    // Tous les lundis à 9h : rappel CRA semaine précédente
    @Scheduled(cron = "0 0 9 * * MON")
    public void sendWeeklyCRAReminders() {
        LocalDate lastMonday = LocalDate.now().minusWeeks(1).with(TemporalAdjusters.previousOrSame(DayOfWeek.MONDAY));
        String weekLabel = lastMonday.format(DateTimeFormatter.ofPattern("dd/MM/yyyy"));
        log.info("Envoi des rappels CRA pour la semaine du {}", weekLabel);

        List<Consultant> activeConsultants = consultantRepository.findByActiveTrue();

        activeConsultants.forEach(consultant -> {
            boolean hasMission = !missionRepository.findActiveForConsultantOnDate(consultant.getId(), lastMonday).isEmpty();
            if (!hasMission) return;

            boolean hasCRA = craRepository.findByConsultantIdAndWeekStart(consultant.getId(), lastMonday).isPresent();
            if (!hasCRA) {
                emailService.sendCRAReminderToConsultant(consultant, weekLabel);
            }
        });
    }

    // Dernier jour de chaque mois à 9h : rappel facturation
    @Scheduled(cron = "0 0 9 28-31 * *")
    public void sendMonthlyInvoiceReminder() {
        LocalDate today = LocalDate.now();
        LocalDate lastDayOfMonth = today.with(TemporalAdjusters.lastDayOfMonth());

        if (!today.equals(lastDayOfMonth)) return;

        String month = today.format(DateTimeFormatter.ofPattern("yyyy-MM"));
        log.info("Envoi du rappel facturation pour le mois {}", month);

        List<MonthlySummaryResponse> summaries = craService.getMonthlySummary(month);
        if (!summaries.isEmpty()) {
            emailService.sendMonthlyInvoiceReminder(managerEmail, summaries, month);
        }
    }
}
