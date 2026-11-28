package com.nearnest.app.domain.usecases

import com.nearnest.app.data.models.Shop
import com.nearnest.app.data.repositories.ShopRepository
import kotlinx.coroutines.flow.Flow

class GetNearbyShopsUseCase(
    private val shopRepository: ShopRepository
) {
    operator fun invoke(): Flow<List<Shop>> {
        return shopRepository.getNearbyShops()
    }
}
