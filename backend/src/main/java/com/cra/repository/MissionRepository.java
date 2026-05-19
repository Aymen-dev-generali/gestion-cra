package com.cra.repository;

import com.cra.entity.Mission;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

public interface MissionRepository extends JpaRepository<Mission, UUID> {
    List<Mission> findByActiveTrue();
    List<Mission> findByConsultantId(UUID consultantId);
    List<Mission> findByClientId(UUID clientId);

    @Query("SELECT m FROM Mission m WHERE m.active = true AND m.startDate <= :date AND (m.endDate IS NULL OR m.endDate >= :date)")
    List<Mission> findActiveMissionsOnDate(@Param("date") LocalDate date);

    @Query("SELECT m FROM Mission m WHERE m.active = true AND m.consultant.id = :consultantId AND m.startDate <= :date AND (m.endDate IS NULL OR m.endDate >= :date)")
    List<Mission> findActiveForConsultantOnDate(@Param("consultantId") UUID consultantId, @Param("date") LocalDate date);
}
