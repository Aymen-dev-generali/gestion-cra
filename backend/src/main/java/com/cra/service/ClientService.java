package com.cra.service;

import com.cra.dto.ClientRequest;
import com.cra.entity.Client;
import com.cra.repository.ClientRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class ClientService {

    private final ClientRepository repository;

    public List<Client> getAll() {
        return repository.findAll();
    }

    public List<Client> getActive() {
        return repository.findByActiveTrue();
    }

    public Client getById(UUID id) {
        return repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Client non trouvé : " + id));
    }

    public Client create(ClientRequest req) {
        Client c = new Client();
        c.setName(req.getName());
        c.setContactName(req.getContactName());
        c.setContactEmail(req.getContactEmail());
        c.setAddress(req.getAddress());
        c.setActive(req.isActive());
        return repository.save(c);
    }

    public Client update(UUID id, ClientRequest req) {
        Client c = getById(id);
        c.setName(req.getName());
        c.setContactName(req.getContactName());
        c.setContactEmail(req.getContactEmail());
        c.setAddress(req.getAddress());
        c.setActive(req.isActive());
        return repository.save(c);
    }

    public void delete(UUID id) {
        Client c = getById(id);
        c.setActive(false);
        repository.save(c);
    }
}
