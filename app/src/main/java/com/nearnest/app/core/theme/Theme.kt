package com.nearnest.app.core.theme

import android.os.Build
import androidx.compose.foundation.isSystemInDarkTheme
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.darkColorScheme
import androidx.compose.material3.dynamicDarkColorScheme
import androidx.compose.material3.dynamicLightColorScheme
import androidx.compose.material3.lightColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.ui.platform.LocalContext

private val LightColorScheme = lightColorScheme(
    primary = GreenPrimary,
    onPrimary = GreenOnPrimary,
    primaryContainer = GreenPrimaryContainer,
    onPrimaryContainer = GreenOnPrimaryContainer,
    secondary = GreenSecondary,
    onSecondary = GreenOnSecondary,
    secondaryContainer = GreenSecondaryContainer,
    onSecondaryContainer = GreenOnSecondaryContainer,
    tertiary = GreenTertiary,
    onTertiary = GreenOnTertiary,
    tertiaryContainer = GreenTertiaryContainer,
    onTertiaryContainer = GreenOnTertiaryContainer,
    background = NearNestBackgroundLight,
    onBackground = NearNestOnBackgroundLight,
    surface = NearNestSurfaceLight,
    onSurface = NearNestOnSurfaceLight
)

private val DarkColorScheme = darkColorScheme(
    primary = GreenSecondary,
    onPrimary = GreenOnSecondaryContainer,
    primaryContainer = GreenTertiary,
    onPrimaryContainer = GreenPrimaryContainer,
    secondary = GreenSecondaryContainer,
    onSecondary = GreenOnSecondaryContainer,
    tertiary = GreenTertiaryContainer,
    onTertiary = GreenOnTertiaryContainer,
    background = NearNestBackgroundDark,
    onBackground = NearNestOnBackgroundDark,
    surface = NearNestSurfaceDark,
    onSurface = NearNestOnSurfaceDark
)

@Composable
fun NearNestTheme(
    darkTheme: Boolean = isSystemInDarkTheme(),
    dynamicColor: Boolean = false,
    content: @Composable () -> Unit
) {
    val colorScheme = when {
        dynamicColor && Build.VERSION.SDK_INT >= Build.VERSION_CODES.S -> {
            val context = LocalContext.current
            if (darkTheme) dynamicDarkColorScheme(context) else dynamicLightColorScheme(context)
        }
        darkTheme -> DarkColorScheme
        else -> LightColorScheme
    }

    MaterialTheme(
        colorScheme = colorScheme,
        typography = Typography,
        content = content
    )
}
