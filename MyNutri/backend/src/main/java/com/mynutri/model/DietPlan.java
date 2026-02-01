package com.mynutri.model;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
public class DietPlan {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Double totalCalories;
    private Double proteinGrams;
    private Double carbGrams;
    private Double fatGrams;

    @Column(columnDefinition = "TEXT")
    private String mealsJson; // Armazenar a estrutura das refeições como JSON string por simplicidade

    @OneToOne
    @JoinColumn(name = "patient_id")
    private Patient patient;
}
