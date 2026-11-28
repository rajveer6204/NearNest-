package com.nearnest.app.data.repositories

import com.nearnest.app.data.models.Shop
import kotlinx.coroutines.flow.Flow

interface ShopRepository {
    fun getNearbyShops(): Flow<List<Shop>>
}
