package com.nearnest.app.di

import android.content.Context
import com.nearnest.app.data.local.UserPreferences

class AppContainer(private val context: Context) {
    val userPreferences: UserPreferences by lazy {
        UserPreferences(context)
    }
}
