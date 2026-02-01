package com.mynutri.controller;

import com.mynutri.model.DietPlan;
import com.mynutri.model.Patient;
import com.mynutri.model.User;
import com.mynutri.model.WeightHistory;
import com.mynutri.repository.DietPlanRepository;
import com.mynutri.repository.PatientRepository;
import com.mynutri.repository.UserRepository;
import com.mynutri.repository.WeightHistoryRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/dashboard")
public class DashboardController {

    @Autowired
    private PatientRepository patientRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private DietPlanRepository dietPlanRepository;

    @Autowired
    private WeightHistoryRepository weightHistoryRepository;

    @GetMapping
    public ResponseEntity<?> getDashboardData() {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        String username = auth.getName();
        User user = userRepository.findByUsername(username).orElseThrow();

        Optional<Patient> patientOpt = patientRepository.findByUserId(user.getId());

        if (patientOpt.isEmpty()) {
            return ResponseEntity.ok(Map.of("hasData", false));
        }

        Patient patient = patientOpt.get();
        Optional<DietPlan> dietPlan = dietPlanRepository.findByPatientId(patient.getId());
        List<WeightHistory> history = weightHistoryRepository.findByPatientIdOrderByDateAsc(patient.getId());

        Map<String, Object> response = new HashMap<>();
        response.put("hasData", true);
        response.put("patient", patient);
        response.put("dietPlan", dietPlan.orElse(null));
        response.put("weightHistory", history);

        return ResponseEntity.ok(response);
    }
}
