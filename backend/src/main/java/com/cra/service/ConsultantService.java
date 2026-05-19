package com.cra.service;

import com.cra.dto.ConsultantRequest;
import com.cra.entity.Consultant;
import com.cra.repository.ConsultantRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class ConsultantService {

    private final ConsultantRepository repository;
    private final SupabaseAdminService supabaseAdminService;

    public List<Consultant> getAll() {
        return repository.findAll();
    }

    public List<Consultant> getActive() {
        return repository.findByActiveTrue();
    }

    public Consultant getById(UUID id) {
        return repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Consultant non trouvé : " + id));
    }

    public Consultant create(ConsultantRequest req) {
        Consultant c = new Consultant();
        c.setName(req.getName());
        c.setEmail(req.getEmail());
        c.setPhone(req.getPhone());
        c.setActive(req.isActive());
        Consultant saved = repository.save(c);
        supabaseAdminService.inviteUser(req.getEmail());
        return saved;
    }

    public Consultant update(UUID id, ConsultantRequest req) {
        Consultant c = getById(id);
        c.setName(req.getName());
        c.setEmail(req.getEmail());
        c.setPhone(req.getPhone());
        c.setUserId(req.getUserId());
        c.setActive(req.isActive());
        return repository.save(c);
    }

    public void sendInvitation(UUID id) {
        Consultant c = getById(id);
        supabaseAdminService.inviteUser(c.getEmail());
    }

    public void delete(UUID id) {
        Consultant c = getById(id);
        c.setActive(false);
        repository.save(c);
    }
}
