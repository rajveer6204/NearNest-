package com.nearnest.app.features.customer.search

import androidx.compose.ui.graphics.vector.ImageVector

data class CategoryGridItem(
    val name: String,
    val icon: ImageVector
)

data class CustomerSearchUiState(
    val selectedTab: Int = 1, // 1 = Search
    val searchQuery: String = "",
    val selectedCategory: String? = null,
    val popularSearches: List<String> = emptyList(),
    val categories: List<CategoryGridItem> = emptyList(),
    val allProducts: List<CustomerSearchProductModel> = emptyList(),
    val searchResults: List<CustomerSearchProductModel> = emptyList(),
    val snackbarMessage: String? = null
)
