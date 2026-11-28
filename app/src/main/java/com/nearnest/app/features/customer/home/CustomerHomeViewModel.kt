package com.nearnest.app.features.customer.home

import androidx.lifecycle.ViewModel
import com.nearnest.app.features.customer.cart.CartRepository
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.update

class CustomerHomeViewModel : ViewModel() {

    private val _uiState = MutableStateFlow(
        CustomerHomeUiState(
            categories = CustomerMockData.categories,
            nearbyShops = CustomerMockData.nearbyShops,
            popularProducts = CustomerMockData.popularProducts
        )
    )
    val uiState: StateFlow<CustomerHomeUiState> = _uiState.asStateFlow()

    fun onTabSelected(index: Int) {
        _uiState.update { it.copy(selectedTab = index) }
    }

    fun onSearchQueryChanged(query: String) {
        _uiState.update { it.copy(searchQuery = query) }
    }

    fun onLocationClicked() {
        _uiState.update {
            it.copy(snackbarMessage = "Location selection will be available in a future phase.")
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
