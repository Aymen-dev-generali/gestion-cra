package com.cra.controller;

import com.cra.dto.ConsultantRequest;
import com.cra.entity.Consultant;
import com.cra.service.ConsultantService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/consultants")
@RequiredArgsConstructor
public class ConsultantController {

    private final ConsultantService service;

    @GetMapping
    public List<Consultant> getAll() {
        return service.getAll();
    }

    @GetMapping("/active")
    public List<Consultant> getActive() {
        return service.getActive();
    }

    @GetMapping("/{id}")
    public Consultant getById(@PathVariable UUID id) {
        return service.getById(id);
    }

    @PostMapping
    public Consultant create(@Valid @RequestBody ConsultantRequest req) {
        return service.create(req);
    }

    @PutMapping("/{id}")
    public Consultant update(@PathVariable UUID id, @Valid @RequestBody ConsultantRequest req) {
        return service.update(id, req);
    }

    @PostMapping("/{id}/invite")
    public ResponseEntity<Void> invite(@PathVariable UUID id) {
        service.sendInvitation(id);
        return ResponseEntity.noContent().build();
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable UUID id) {
        service.delete(id);
        return ResponseEntity.noContent().build();
    }
}
