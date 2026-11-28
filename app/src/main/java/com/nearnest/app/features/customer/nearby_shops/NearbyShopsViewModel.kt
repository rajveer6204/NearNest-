package com.nearnest.app.features.customer.nearby_shops

import androidx.lifecycle.ViewModel
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.update

class NearbyShopsViewModel : ViewModel() {

    private val _uiState = MutableStateFlow(
        NearbyShopsUiState(
            allShops = NearbyShopsMockData.mockShops,
            categories = NearbyShopsMockData.categories
        )
    )
    val uiState: StateFlow<NearbyShopsUiState> = _uiState.asStateFlow()

    init {
        applyFiltersAndSort()
    }

    fun onSearchQueryChanged(query: String) {
        _uiState.update { it.copy(searchQuery = query) }
        applyFiltersAndSort()
    }

    fun clearSearchQuery() {
        _uiState.update { it.copy(searchQuery = "") }
        applyFiltersAndSort()
    }

    fun onCategorySelected(category: String) {
        _uiState.update { it.copy(selectedCategory = category) }
        applyFiltersAndSort()
    }

    fun onSortOptionSelected(sortOption: ShopSortOption) {
        _uiState.update { it.copy(sortOption = sortOption) }
        applyFiltersAndSort()
    }

    fun onShopClicked(shop: NearbyShopModel) {
        _uiState.update {
            it.copy(snackbarMessage = "Shop details for '${shop.name}' will be implemented in a future phase.")
        }
    }

    fun clearSnackbarMessage() {
        _uiState.update { it.copy(snackbarMessage = null) }
    }

    private fun applyFiltersAndSort() {
        _uiState.update { state ->
            val query = state.searchQuery.trim().lowercase()
            val category = state.selectedCategory

            val filtered = state.allShops.filter { shop ->
                val matchesCategory = (category == "All" || shop.category.equals(category, ignoreCase = true) ||
                        (category == "Beauty" && shop.category.contains("Beauty", ignoreCase = true)))
                val matchesQuery = query.isEmpty() ||
                        shop.name.lowercase().contains(query) ||
                        shop.category.lowercase().contains(query) ||
                        shop.description.lowercase().contains(query)

                matchesCategory && matchesQuery
            }

            val sorted = when (state.sortOption) {
                ShopSortOption.NEAREST -> filtered.sortedBy { it.distanceKm }
                ShopSortOption.HIGHEST_RATED -> filtered.sortedByDescending { it.rating }
            }

            state.copy(filteredShops = sorted)
        }
    }
}
