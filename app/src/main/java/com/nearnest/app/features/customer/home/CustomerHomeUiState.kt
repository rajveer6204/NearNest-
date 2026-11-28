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
    val description: String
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
    val locationName: String = "Your Nearby Location",
    val distanceRadius: String = "Shops within 5 KM",
    val categories: List<CategoryItem> = emptyList(),
    val nearbyShops: List<ShopItem> = emptyList(),
    val popularProducts: List<ProductItem> = emptyList(),
    val snackbarMessage: String? = null
)
