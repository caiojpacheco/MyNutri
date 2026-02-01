package com.mynutri.controller;

import com.mynutri.model.DietPlan;
import com.mynutri.model.Patient;
import com.mynutri.model.User;
import com.mynutri.model.WeightHistory;
import com.mynutri.repository.PatientRepository;
import com.mynutri.repository.UserRepository;
import com.mynutri.repository.WeightHistoryRepository;
import com.mynutri.service.NutritionService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;

import java.util.Optional;

@RestController
@RequestMapping("/api/patients")
public class PatientController {

    @Autowired
    private PatientRepository patientRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private NutritionService nutritionService;

    @Autowired
    private WeightHistoryRepository weightHistoryRepository;

    @PostMapping
    public ResponseEntity<?> createOrUpdatePatient(@RequestBody Patient patient) {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        String username = auth.getName();
        User user = userRepository.findByUsername(username).orElseThrow();

        // Verifica se já existe paciente para este usuário
        Optional<Patient> existing = patientRepository.findByUserId(user.getId());
        if (existing.isPresent()) {
            Patient p = existing.get();
            // Atualiza dados
            p.setAge(patient.getAge());
            p.setHeight(patient.getHeight());
            p.setCurrentWeight(patient.getCurrentWeight());
            p.setActivityLevel(patient.getActivityLevel());
            p.setGoal(patient.getGoal());
            p.setGender(patient.getGender());
            p.setName(patient.getName());
            patient = patientRepository.save(p);
        } else {
            patient.setUser(user);
            patient = patientRepository.save(patient);
        }

        // Registra histórico de peso inicial/atual
        WeightHistory history = new WeightHistory();
        history.setPatient(patient);
        history.setWeight(patient.getCurrentWeight());
        history.setDate(LocalDate.now());
        weightHistoryRepository.save(history);

        // Gera nova dieta automaticamente ao atualizar dados
        DietPlan plan = nutritionService.generateDiet(patient);

        return ResponseEntity.ok(plan);
    }

    @GetMapping("/me")
    public ResponseEntity<?> getMyData() {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        String username = auth.getName();
        User user = userRepository.findByUsername(username).orElseThrow();

        return patientRepository.findByUserId(user.getId())
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
}
