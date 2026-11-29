package com.nearnest.app.features.customer.nearby_shops

data class NearbyShopModel(
    val id: String,
    val name: String,
    val category: String,
    val distanceKm: Double,
    val rating: Double,
    val isOpen: Boolean,
    val description: String,
    val address: String,
    val latitude: Double = 28.6139,
    val longitude: Double = 77.2090,
    val approvalStatus: String = "APPROVED"
) {
    val distanceFormatted: String
        get() = "$distanceKm km"
}
