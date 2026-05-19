package com.cra.controller;

import com.cra.dto.ClientRequest;
import com.cra.entity.Client;
import com.cra.service.ClientService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/clients")
@RequiredArgsConstructor
public class ClientController {

    private final ClientService service;

    @GetMapping
    public List<Client> getAll() {
        return service.getAll();
    }

    @GetMapping("/active")
    public List<Client> getActive() {
        return service.getActive();
    }

    @GetMapping("/{id}")
    public Client getById(@PathVariable UUID id) {
        return service.getById(id);
    }

    @PostMapping
    public Client create(@Valid @RequestBody ClientRequest req) {
        return service.create(req);
    }

    @PutMapping("/{id}")
    public Client update(@PathVariable UUID id, @Valid @RequestBody ClientRequest req) {
        return service.update(id, req);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable UUID id) {
        service.delete(id);
        return ResponseEntity.noContent().build();
    }
}
