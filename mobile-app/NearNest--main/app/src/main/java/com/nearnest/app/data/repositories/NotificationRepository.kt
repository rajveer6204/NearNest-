package com.nearnest.app.data.repositories

import com.google.firebase.messaging.FirebaseMessaging
import kotlinx.coroutines.tasks.await

interface NotificationRepository {
    suspend fun getFcmToken(): Result<String>
}

class FcmNotificationRepository(
    private val firebaseMessaging: FirebaseMessaging = FirebaseMessaging.getInstance()
) : NotificationRepository {

    override suspend fun getFcmToken(): Result<String> {
        return try {
            val token = firebaseMessaging.token.await()
            if (!token.isNullOrBlank()) {
                Result.success(token)
            } else {
                Result.failure(Exception("FCM token is null or empty"))
            }
        } catch (e: Exception) {
            Result.failure(e)
        }
    }
}
