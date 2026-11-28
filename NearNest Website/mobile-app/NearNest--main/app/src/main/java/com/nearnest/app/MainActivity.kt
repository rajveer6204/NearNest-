package com.nearnest.app

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.navigation.compose.rememberNavController
import com.nearnest.app.core.navigation.NearNestNavGraph
import com.nearnest.app.core.navigation.Screen
import com.nearnest.app.core.notifications.NotificationHelper
import com.nearnest.app.core.theme.NearNestTheme

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        enableEdgeToEdge()

        // Initialize NearNest Notification Channel
        NotificationHelper.createNotificationChannel(applicationContext)

        val targetScreen = intent?.getStringExtra("target_screen")
        val initialRoute = when (targetScreen) {
            "customer_orders" -> Screen.CustomerOrders.route
            "seller_orders" -> Screen.SellerDashboard.route
            "approval_status" -> Screen.ApprovalStatus.route
            else -> Screen.Splash.route
        }

        setContent {
            NearNestTheme {
                val navController = rememberNavController()
                NearNestNavGraph(
                    navController = navController,
                    startDestination = initialRoute
                )
            }
        }
    }
}
