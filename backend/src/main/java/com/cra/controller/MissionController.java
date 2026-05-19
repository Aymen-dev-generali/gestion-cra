package com.cra.controller;

import com.cra.dto.MissionRequest;
import com.cra.entity.Mission;
import com.cra.service.MissionService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/missions")
@RequiredArgsConstructor
public class MissionController {

    private final MissionService service;

    @GetMapping
    public List<Mission> getAll() {
        return service.getAll();
    }

    @GetMapping("/active")
    public List<Mission> getActive() {
        return service.getActive();
    }

    @GetMapping("/{id}")
    public Mission getById(@PathVariable UUID id) {
        return service.getById(id);
    }

    @GetMapping("/consultant/{consultantId}")
    public List<Mission> getByConsultant(@PathVariable UUID consultantId) {
        return service.getByConsultant(consultantId);
    }

    @PostMapping
    public Mission create(@Valid @RequestBody MissionRequest req) {
        return service.create(req);
    }

    @PutMapping("/{id}")
    public Mission update(@PathVariable UUID id, @Valid @RequestBody MissionRequest req) {
        return service.update(id, req);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable UUID id) {
        service.delete(id);
        return ResponseEntity.noContent().build();
    }
}
