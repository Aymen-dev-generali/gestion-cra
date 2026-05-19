package com.cra.service;

import com.cra.dto.MissionRequest;
import com.cra.entity.Mission;
import com.cra.repository.ClientRepository;
import com.cra.repository.ConsultantRepository;
import com.cra.repository.MissionRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class MissionService {

    private final MissionRepository missionRepository;
    private final ConsultantRepository consultantRepository;
    private final ClientRepository clientRepository;

    public List<Mission> getAll() {
        return missionRepository.findAll();
    }

    public List<Mission> getActive() {
        return missionRepository.findByActiveTrue();
    }

    public Mission getById(UUID id) {
        return missionRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Mission non trouvée : " + id));
    }

    public List<Mission> getByConsultant(UUID consultantId) {
        return missionRepository.findByConsultantId(consultantId);
    }

    public List<Mission> getActiveForConsultantToday(UUID consultantId) {
        return missionRepository.findActiveForConsultantOnDate(consultantId, LocalDate.now());
    }

    public Mission create(MissionRequest req) {
        Mission m = new Mission();
        m.setTitle(req.getTitle());
        m.setConsultant(consultantRepository.findById(req.getConsultantId())
                .orElseThrow(() -> new RuntimeException("Consultant non trouvé")));
        m.setClient(clientRepository.findById(req.getClientId())
                .orElseThrow(() -> new RuntimeException("Client non trouvé")));
        m.setStartDate(req.getStartDate());
        m.setEndDate(req.getEndDate());
        m.setTjm(req.getTjm());
        m.setActive(req.isActive());
        return missionRepository.save(m);
    }

    public Mission update(UUID id, MissionRequest req) {
        Mission m = getById(id);
        m.setTitle(req.getTitle());
        m.setConsultant(consultantRepository.findById(req.getConsultantId())
                .orElseThrow(() -> new RuntimeException("Consultant non trouvé")));
        m.setClient(clientRepository.findById(req.getClientId())
                .orElseThrow(() -> new RuntimeException("Client non trouvé")));
        m.setStartDate(req.getStartDate());
        m.setEndDate(req.getEndDate());
        m.setTjm(req.getTjm());
        m.setActive(req.isActive());
        return missionRepository.save(m);
    }

    public void delete(UUID id) {
        Mission m = getById(id);
        m.setActive(false);
        missionRepository.save(m);
    }
}
