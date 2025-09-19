package com.example.healthtracker.model

import java.util.Date

data class User(
    val uid: String = "",
    val name: String = "",
    val email: String = "",
    val dob: String? = null, // Store as ISO 8601 string "YYYY-MM-DD"
    val sex: String? = null, // "M", "F", "Other"
    val heightCm: Double? = null,
    val weightKg: Double? = null,
    val targetWeightKg: Double? = null,
    val activityLevel: String? = null, // e.g., "sedentary", "moderate"
    val calorieGoal: Int? = null,
    val dietPref: String? = null, // e.g., "vegetarian"
    val language: String = "en",
    val createdAt: Date? = null,
    val updatedAt: Date? = null
)
