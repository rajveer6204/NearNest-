package com.nearnest.app.features.customer.nearby_shops

data class NearbyShopModel(
    val id: String,
    val name: String,
    val category: String,
    val distanceKm: Double,
    val rating: Double,
    val isOpen: Boolean,
    val description: String,
    val address: String
) {
    val distanceFormatted: String
        get() = "$distanceKm km"
}
