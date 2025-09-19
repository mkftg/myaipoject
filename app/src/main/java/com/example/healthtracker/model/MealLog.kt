package com.example.healthtracker.model

import java.util.Date

data class MealLog(
    val id: String = "",
    val userId: String = "",
    val foodId: String = "", // Reference to the original food item in 'foods' collection
    val foodSnapshot: FoodSnapshot = FoodSnapshot(),
    val quantity: Double = 1.0,
    val serving: String = "", // e.g., "1 medium (120g)"
    val timestamp: Date = Date(),
    val mealType: String = "", // "breakfast", "lunch", "snack", "dinner"
    val source: String = "db" // "db", "user", "scan"
)

/**
 * A snapshot of the food's key nutritional information at the time of logging.
 * This ensures that historical logs remain accurate even if the original food item is updated.
 * The values here represent the total nutrients for *one unit* of the specified serving size.
 */
data class FoodSnapshot(
    val name: LocalizedName = LocalizedName(),
    val calories: Double = 0.0,
    val protein: Double = 0.0,
    val carbs: Double = 0.0,
    val fat: Double = 0.0
)
