package com.mynutri.service;

import com.mynutri.model.DietPlan;
import com.mynutri.model.Patient;
import com.mynutri.repository.DietPlanRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class NutritionService {

    @Autowired
    private DietPlanRepository dietPlanRepository;

    public DietPlan generateDiet(Patient patient) {
        double tmb = calculateTMB(patient);
        double tdee = calculateTDEE(tmb, patient.getActivityLevel());
        double targetCalories = adjustForGoal(tdee, patient.getGoal());

        DietPlan plan = new DietPlan();
        plan.setPatient(patient);
        plan.setTotalCalories(targetCalories);

        // Distribuição de Macros (ex: 30% P, 40% C, 30% G)
        // Ajustar conforme objetivo se necessário
        plan.setProteinGrams((targetCalories * 0.30) / 4);
        plan.setCarbGrams((targetCalories * 0.40) / 4);
        plan.setFatGrams((targetCalories * 0.30) / 9);

        plan.setMealsJson(generateMealsJson(targetCalories));

        return dietPlanRepository.save(plan);
    }

    private double calculateTMB(Patient patient) {
        // Fórmula de Mifflin-St Jeor
        if ("MALE".equalsIgnoreCase(patient.getGender())) {
            return (10 * patient.getCurrentWeight()) + (6.25 * patient.getHeight()) - (5 * patient.getAge()) + 5;
        } else {
            return (10 * patient.getCurrentWeight()) + (6.25 * patient.getHeight()) - (5 * patient.getAge()) - 161;
        }
    }

    private double calculateTDEE(double tmb, String activityLevel) {
        switch (activityLevel) {
            case "SEDENTARY":
                return tmb * 1.2;
            case "LIGHT":
                return tmb * 1.375;
            case "MODERATE":
                return tmb * 1.55;
            case "ACTIVE":
                return tmb * 1.725;
            case "VERY_ACTIVE":
                return tmb * 1.9;
            default:
                return tmb * 1.2;
        }
    }

    private double adjustForGoal(double tdee, String goal) {
        switch (goal) {
            case "LOSE":
                return tdee - 500; // Déficit de 500kcal
            case "GAIN":
                return tdee + 500; // Superávit de 500kcal
            default:
                return tdee;
        }
    }

    private String generateMealsJson(double calories) {
        // Simplificação: Retorna um JSON estático ajustado proporcionalmente (mock)
        // Em um sistema real, isso viria de um banco de alimentos
        return "[{\"name\":\"Café da Manhã\",\"calories\":" + (int) (calories * 0.25)
                + ",\"description\":\"Ovos mexidos com torradas integrais e fruta\"}," +
                "{\"name\":\"Almoço\",\"calories\":" + (int) (calories * 0.35)
                + ",\"description\":\"Peito de frango grelhado, arroz integral e salada variada\"}," +
                "{\"name\":\"Lanche da Tarde\",\"calories\":" + (int) (calories * 0.15)
                + ",\"description\":\"Iogurte natural com aveia e mel\"}," +
                "{\"name\":\"Jantar\",\"calories\":" + (int) (calories * 0.25)
                + ",\"description\":\"Filé de peixe assado com legumes no vapor\"}]";
    }
}
