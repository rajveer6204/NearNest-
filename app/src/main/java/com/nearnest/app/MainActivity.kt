package com.nearnest.app

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.navigation.compose.rememberNavController
import com.nearnest.app.core.navigation.NearNestNavGraph
import com.nearnest.app.core.theme.NearNestTheme

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        enableEdgeToEdge()
        setContent {
            NearNestTheme {
                val navController = rememberNavController()
                NearNestNavGraph(navController = navController)
            }
        }
    }
}
