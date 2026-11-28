package com.nearnest.app.data.repositories

import com.nearnest.app.data.models.User
import kotlinx.coroutines.flow.Flow

interface UserRepository {
    fun getUserProfile(): Flow<User?>
}
