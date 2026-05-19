package com.cra.service;

import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.web.client.HttpClientErrorException;
import org.springframework.web.client.RestTemplate;

import java.util.Map;

@Slf4j
@Service
public class SupabaseAdminService {

    @Value("${supabase.url}")
    private String supabaseUrl;

    @Value("${supabase.service-role-key}")
    private String serviceRoleKey;

    private final RestTemplate restTemplate = new RestTemplate();

    public void inviteUser(String email) {
        if (serviceRoleKey == null || serviceRoleKey.isBlank()) {
            log.warn("SUPABASE_SERVICE_ROLE_KEY non configuré — invitation ignorée pour {}", email);
            return;
        }
        try {
            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_JSON);
            headers.set("Authorization", "Bearer " + serviceRoleKey);
            headers.set("apikey", serviceRoleKey);

            Map<String, String> body = Map.of("email", email);
            HttpEntity<Map<String, String>> request = new HttpEntity<>(body, headers);

            restTemplate.postForEntity(supabaseUrl + "/auth/v1/invite", request, String.class);
            log.info("Invitation Supabase envoyée à {}", email);
        } catch (HttpClientErrorException e) {
            if (e.getStatusCode() == HttpStatus.UNPROCESSABLE_ENTITY) {
                log.info("Compte Supabase déjà existant pour {} — pas de renvoi", email);
            } else {
                log.error("Erreur invitation Supabase pour {} : {}", email, e.getMessage());
                throw new RuntimeException("Impossible d'envoyer l'invitation à " + email);
            }
        } catch (Exception e) {
            log.error("Erreur invitation Supabase pour {} : {}", email, e.getMessage());
            throw new RuntimeException("Impossible d'envoyer l'invitation à " + email);
        }
    }
}
