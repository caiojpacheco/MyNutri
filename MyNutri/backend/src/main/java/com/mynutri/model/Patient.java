package com.mynutri.model;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDate;

@Entity
@Data
public class Patient {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    private Integer age;
    private String gender; // "MALE", "FEMALE"
    private Double height; // em cm
    private Double currentWeight;
    private Double targetWeight;
    private String activityLevel; // "SEDENTARY", "LIGHT", "MODERATE", "ACTIVE", "VERY_ACTIVE"
    private String goal; // "LOSE", "MAINTAIN", "GAIN"

    @Column(length = 1000)
    private String restrictions; // JSON ou texto livre

    @OneToOne
    private User user;
}
