package com.nearnest.app.features.customer.home

import android.content.Context
import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import com.nearnest.app.core.location.LocationUtils
import com.nearnest.app.data.repositories.firestore.FirestoreShopRepository
import com.nearnest.app.data.repositories.firestore.ShopFirestoreRepository
import com.nearnest.app.features.customer.cart.CartRepository
import com.nearnest.app.features.customer.nearby_shops.NearbyShopsMockData
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.update
import kotlinx.coroutines.launch

class CustomerHomeViewModel(
    private val shopFirestoreRepository: ShopFirestoreRepository = FirestoreShopRepository()
) : ViewModel() {

    private val _uiState = MutableStateFlow(
        CustomerHomeUiState(
            categories = CustomerMockData.categories,
            popularProducts = CustomerMockData.popularProducts
        )
    )
    val uiState: StateFlow<CustomerHomeUiState> = _uiState.asStateFlow()

    init {
        // Initial setup with default coordinates
        updateNearbyShops(28.6139, 77.2090)
    }

    fun onTabSelected(index: Int) {
        _uiState.update { it.copy(selectedTab = index) }
    }

    fun onSearchQueryChanged(query: String) {
        _uiState.update { it.copy(searchQuery = query) }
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
                val userLocation = result.getOrNull()
                if (userLocation != null) {
                    onLocationUpdated(
                        userLocation.latitude,
                        userLocation.longitude,
                        userLocation.addressName
                    )
                } else {
                    _uiState.update {
                        it.copy(
                            isLocationLoading = false,
                            snackbarMessage = "Could not fetch current GPS location. Showing default area."
                        )
                    }
                }
            } else {
                _uiState.update {
                    it.copy(
                        isLocationLoading = false,
                        snackbarMessage = "Location access error. Showing default nearby area."
                    )
                }
            }
        }
    }

    fun onLocationPermissionDenied() {
        _uiState.update {
            it.copy(
                isLocationPermissionGranted = false,
                isLocationLoading = false,
                locationName = "Central Sector 12 (Permission Denied)",
                snackbarMessage = "Location permission is required to detect nearby shops accurately."
            )
        }
    }

    private fun updateNearbyShops(userLat: Double, userLng: Double) {
        viewModelScope.launch {
            // Check Firestore for live shops or fallback to mock shops
            val mockItems = NearbyShopsMockData.mockShops.map { mock ->
                val dist = LocationUtils.calculateDistanceKm(
                    userLat, userLng,
                    mock.latitude, mock.longitude
                )
                ShopItem(
                    id = mock.id,
                    name = mock.name,
                    category = mock.category,
                    distance = "$dist km",
                    rating = mock.rating,
                    isOpen = mock.isOpen,
                    description = mock.description,
                    latitude = mock.latitude,
                    longitude = mock.longitude,
                    distanceKm = dist
                )
            }.filter { it.distanceKm <= LocationUtils.MAX_NEARBY_RADIUS_KM && it.isOpen }
                .sortedBy { it.distanceKm }

            _uiState.update { state ->
                state.copy(nearbyShops = mockItems)
            }
        }
    }

    fun onLocationClicked() {
        _uiState.update {
            it.copy(snackbarMessage = "Location auto-detected: ${it.locationName}")
        }
    }

    fun onNotificationsClicked() {
        _uiState.update {
            it.copy(snackbarMessage = "Notifications will be integrated in a future phase.")
        }
    }

    fun onSearchClicked() {
        _uiState.update {
            it.copy(snackbarMessage = "Search functionality will be integrated in a future phase.")
        }
    }

    fun onCategoryClicked(categoryName: String) {
        _uiState.update {
            it.copy(snackbarMessage = "Browsing '$categoryName' will be implemented in a future phase.")
        }
    }

    fun onShopClicked(shopName: String) {
        _uiState.update {
            it.copy(snackbarMessage = "Shop details for '$shopName' will be available in a future phase.")
        }
    }

    fun onAddProductClicked(productName: String) {
        val product = _uiState.value.popularProducts.find { it.name == productName }
        if (product != null) {
            val priceInt = product.price.replace("₹", "").toIntOrNull() ?: 50
            CartRepository.addToCart(
                productId = product.id,
                productName = product.name,
                shopId = "s1",
                shopName = product.shopName,
                priceInRupees = priceInt,
                quantity = 1,
                unitInfo = "1 Unit",
                category = product.category
            )
            _uiState.update {
                it.copy(snackbarMessage = "Added '${product.name}' to cart!")
            }
        }
    }

    fun clearSnackbarMessage() {
        _uiState.update { it.copy(snackbarMessage = null) }
    }
}
