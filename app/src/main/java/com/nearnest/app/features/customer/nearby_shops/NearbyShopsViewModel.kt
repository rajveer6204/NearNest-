package com.nearnest.app.features.customer.nearby_shops

import android.content.Context
import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import com.nearnest.app.core.location.LocationUtils
import com.nearnest.app.data.repositories.firestore.FirestoreShopRepository
import com.nearnest.app.data.repositories.firestore.ShopFirestoreRepository
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.update
import kotlinx.coroutines.launch

class NearbyShopsViewModel(
    private val shopFirestoreRepository: ShopFirestoreRepository = FirestoreShopRepository()
) : ViewModel() {

    private val _uiState = MutableStateFlow(
        NearbyShopsUiState(
            categories = NearbyShopsMockData.categories
        )
    )
    val uiState: StateFlow<NearbyShopsUiState> = _uiState.asStateFlow()

    init {
        updateNearbyShops(28.6139, 77.2090)
    }

    fun onLocationUpdated(lat: Double, lng: Double, addressName: String) {
        _uiState.update {
            it.copy(
                userLat = lat,
                userLng = lng,
                locationName = addressName,
                isLocationPermissionGranted = true,
                isLocationLoading = false
            )
        }
        updateNearbyShops(lat, lng)
    }

    fun refreshLocation(context: Context) {
        _uiState.update { it.copy(isLocationLoading = true) }
        viewModelScope.launch {
            val result = LocationUtils.getCurrentLocation(context)
            if (result.isSuccess) {
                val loc = result.getOrNull()
                if (loc != null) {
                    onLocationUpdated(loc.latitude, loc.longitude, loc.addressName)
                } else {
                    _uiState.update { it.copy(isLocationLoading = false) }
                }
            } else {
                _uiState.update {
                    it.copy(
                        isLocationLoading = false,
                        snackbarMessage = "Location access error. Showing default area."
                    )
                }
            }
        }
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
            it.copy(snackbarMessage = "Navigating to '${shop.name}'")
        }
    }

    fun clearSnackbarMessage() {
        _uiState.update { it.copy(snackbarMessage = null) }
    }

    private fun updateNearbyShops(userLat: Double, userLng: Double) {
        viewModelScope.launch {
            val updatedMockShops = NearbyShopsMockData.mockShops.map { shop ->
                val dist = LocationUtils.calculateDistanceKm(
                    userLat, userLng,
                    shop.latitude, shop.longitude
                )
                shop.copy(distanceKm = dist)
            }.filter { it.distanceKm <= LocationUtils.MAX_NEARBY_RADIUS_KM && it.isOpen && it.approvalStatus == "APPROVED" }

            _uiState.update { state ->
                state.copy(allShops = updatedMockShops)
            }
            applyFiltersAndSort()
        }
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
