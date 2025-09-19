package com.example.healthtracker.model

import java.util.Date

data class Food(
    val id: String = "",
    val name: LocalizedName = LocalizedName(),
    val aliases: List<String> = emptyList(),
    val category: String = "",
    val subCategory: String? = null,
    val caloriesPer100g: Double = 0.0,
    val proteinPer100g: Double = 0.0,
    val carbsPer100g: Double = 0.0,
    val fatPer100g: Double = 0.0,
    val fiberPer100g: Double? = null,
    val servingSizes: List<ServingSize> = emptyList(),
    val imageUrl: String? = null,
    val userGenerated: Boolean = false,
    val approved: Boolean = true,
    val createdBy: String? = null, // User ID
    val createdAt: Date? = null,
    val modifiedAt: Date? = null,
    val moderationStatus: String = "approved" // e.g., "pending", "approved", "rejected"
)

data class LocalizedName(
    val en: String = "",
    val hi: String? = null
)

data class ServingSize(
    val label: String = "", // e.g., "1 cup", "1 medium"
    val grams: Double = 0.0
)
