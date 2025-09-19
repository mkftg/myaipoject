package com.example.healthtracker

import android.app.Application
import dagger.hilt.android.HiltAndroidApp

/**
 * The base Application class for the app.
 * The @HiltAndroidApp annotation triggers Hilt's code generation, including a base
 * class for the application that serves as the application-level dependency container.
 */
@HiltAndroidApp
class HealthTrackerApplication : Application() {
    override fun onCreate() {
        super.onCreate()
        // Application-level initialization code can go here.
    }
}
