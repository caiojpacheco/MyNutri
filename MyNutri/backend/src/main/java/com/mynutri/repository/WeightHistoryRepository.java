package com.mynutri.repository;

import com.mynutri.model.WeightHistory;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface WeightHistoryRepository extends JpaRepository<WeightHistory, Long> {
    List<WeightHistory> findByPatientIdOrderByDateAsc(Long patientId);
}
