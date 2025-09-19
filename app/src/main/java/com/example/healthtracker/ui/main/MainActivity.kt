package com.example.healthtracker.ui.main

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.material3.Text
import dagger.hilt.android.AndroidEntryPoint

/**
 * The main entry point of the application UI.
 * This activity hosts all the Jetpack Compose content.
 */
@AndroidEntryPoint
class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent {
            // Main app content will be rendered here.
            // For now, it's just a placeholder.
            Text(text = "Welcome to Health Tracker!")
        }
    }
}
