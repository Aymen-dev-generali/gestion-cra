package com.cra.repository;

import com.cra.entity.CRA;
import com.cra.entity.CRAStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface CRARepository extends JpaRepository<CRA, UUID> {

    List<CRA> findByConsultantId(UUID consultantId);

    Optional<CRA> findByConsultantIdAndWeekStart(UUID consultantId, LocalDate weekStart);

    List<CRA> findByWeekStart(LocalDate weekStart);

    @Query("SELECT c FROM CRA c WHERE c.weekStart >= :start AND c.weekStart <= :end")
    List<CRA> findByWeekStartBetween(@Param("start") LocalDate start, @Param("end") LocalDate end);

    @Query("SELECT c FROM CRA c WHERE c.consultant.id = :consultantId AND c.weekStart >= :start AND c.weekStart <= :end")
    List<CRA> findByConsultantAndPeriod(@Param("consultantId") UUID consultantId,
                                         @Param("start") LocalDate start,
                                         @Param("end") LocalDate end);

    List<CRA> findByConsultantIdAndStatus(UUID consultantId, CRAStatus status);
}
