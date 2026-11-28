package com.nearnest.app.features.customer.nearby_shops

enum class ShopSortOption(val label: String) {
    NEAREST("Nearest First"),
    HIGHEST_RATED("Highest Rated")
}

data class NearbyShopsUiState(
    val searchQuery: String = "",
    val selectedCategory: String = "All",
    val sortOption: ShopSortOption = ShopSortOption.NEAREST,
    val locationName: String = "Shops within 5 KM",
    val userLat: Double = 28.6139,
    val userLng: Double = 77.2090,
    val isLocationLoading: Boolean = false,
    val isLocationPermissionGranted: Boolean = false,
    val allShops: List<NearbyShopModel> = emptyList(),
    val filteredShops: List<NearbyShopModel> = emptyList(),
    val categories: List<String> = emptyList(),
    val snackbarMessage: String? = null
)
