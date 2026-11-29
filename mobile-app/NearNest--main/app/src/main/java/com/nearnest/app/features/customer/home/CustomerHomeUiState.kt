package com.nearnest.app.features.customer.home

import androidx.compose.ui.graphics.vector.ImageVector

data class CategoryItem(
    val name: String,
    val icon: ImageVector
)

data class ShopItem(
    val id: String,
    val name: String,
    val category: String,
    val distance: String,
    val rating: Double,
    val isOpen: Boolean,
    val description: String,
    val latitude: Double = 28.6139,
    val longitude: Double = 77.2090,
    val distanceKm: Double = 0.0
)

data class ProductItem(
    val id: String,
    val name: String,
    val price: String,
    val shopName: String,
    val category: String
)

data class CustomerHomeUiState(
    val selectedTab: Int = 0, // 0 = Home, 1 = Search, 2 = Orders, 3 = Profile
    val searchQuery: String = "",
    val locationName: String = "Detecting location...",
    val isLocationLoading: Boolean = false,
    val isLocationPermissionGranted: Boolean = false,
    val distanceRadiusLabel: String = "Shops within 5 KM",
    val userLat: Double = 28.6139,
    val userLng: Double = 77.2090,
    val categories: List<CategoryItem> = emptyList(),
    val nearbyShops: List<ShopItem> = emptyList(),
    val popularProducts: List<ProductItem> = emptyList(),
    val snackbarMessage: String? = null
)
