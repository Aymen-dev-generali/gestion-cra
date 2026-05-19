package com.cra.service;

import com.cra.dto.MonthlySummaryResponse;
import com.cra.entity.Consultant;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

import java.util.List;

@Slf4j
@Service
@RequiredArgsConstructor
public class EmailService {

    private final JavaMailSender mailSender;

    public void sendCRAReminderToConsultant(Consultant consultant, String weekLabel) {
        try {
            SimpleMailMessage msg = new SimpleMailMessage();
            msg.setTo(consultant.getEmail());
            msg.setSubject("Rappel : remplissez votre CRA pour la semaine " + weekLabel);
            msg.setText(
                "Bonjour " + consultant.getName() + ",\n\n" +
                "Vous n'avez pas encore soumis votre CRA pour la semaine du " + weekLabel + ".\n" +
                "Merci de vous connecter à l'application et de remplir votre compte rendu d'activité.\n\n" +
                "Cordialement,\nL'équipe de gestion"
            );
            mailSender.send(msg);
            log.info("Rappel CRA envoyé à {}", consultant.getEmail());
        } catch (Exception e) {
            log.error("Erreur envoi email à {} : {}", consultant.getEmail(), e.getMessage());
        }
    }

    public void sendMonthlyInvoiceReminder(String managerEmail, List<MonthlySummaryResponse> summaries, String month) {
        try {
            StringBuilder body = new StringBuilder();
            body.append("Bonjour,\n\n");
            body.append("Voici le récapitulatif des CRA pour le mois de ").append(month).append(" :\n\n");

            summaries.forEach(s -> {
                body.append("- Client : ").append(s.getClientName()).append("\n");
                body.append("  Consultant : ").append(s.getConsultantName()).append("\n");
                body.append("  Jours travaillés : ").append(s.getTotalDays()).append("\n");
                body.append("  TJM : ").append(s.getTjm()).append(" €\n");
                body.append("  Montant total : ").append(s.getTotalAmount()).append(" €\n\n");
            });

            body.append("Pensez à établir vos factures.\n\nCordialement,\nL'application GestionCRA");

            SimpleMailMessage msg = new SimpleMailMessage();
            msg.setTo(managerEmail);
            msg.setSubject("Rappel facturation - " + month);
            msg.setText(body.toString());
            mailSender.send(msg);
            log.info("Rappel facturation envoyé à {}", managerEmail);
        } catch (Exception e) {
            log.error("Erreur envoi rappel facturation : {}", e.getMessage());
        }
    }
}
