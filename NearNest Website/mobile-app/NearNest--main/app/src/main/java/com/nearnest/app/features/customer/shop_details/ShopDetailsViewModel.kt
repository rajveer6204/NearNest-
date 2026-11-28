package com.nearnest.app.features.customer.shop_details

import androidx.lifecycle.ViewModel
import com.nearnest.app.features.customer.cart.CartRepository
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.update

class ShopDetailsViewModel : ViewModel() {

    private val _uiState = MutableStateFlow(ShopDetailsUiState())
    val uiState: StateFlow<ShopDetailsUiState> = _uiState.asStateFlow()

    fun loadShopDetails(shopId: String) {
        val shop = ShopDetailsMockData.getShopById(shopId)
        _uiState.update {
            it.copy(
                shopInfo = shop,
                filteredProducts = shop.products
            )
        }
        applyFilters()
    }

    fun onSearchQueryChanged(query: String) {
        _uiState.update { it.copy(searchQuery = query) }
        applyFilters()
    }

    fun clearSearchQuery() {
        _uiState.update { it.copy(searchQuery = "") }
        applyFilters()
    }

    fun onStockFilterSelected(filter: ProductStockFilter) {
        _uiState.update { it.copy(stockFilter = filter) }
        applyFilters()
    }

    fun onAddProductClicked(productName: String) {
        val shop = _uiState.value.shopInfo ?: return
        val product = shop.products.find { it.name == productName } ?: return
        CartRepository.addToCart(
            productId = product.id,
            productName = product.name,
            shopId = shop.id,
            shopName = shop.name,
            priceInRupees = product.priceInRupees,
            quantity = 1,
            unitInfo = product.quantityInfo,
            category = product.category
        )
        _uiState.update {
            it.copy(snackbarMessage = "Added '${product.name}' to cart!")
        }
    }

    fun clearSnackbarMessage() {
        _uiState.update { it.copy(snackbarMessage = null) }
    }

    private fun applyFilters() {
        _uiState.update { state ->
            val shop = state.shopInfo ?: return@update state
            val query = state.searchQuery.trim().lowercase()
            val filter = state.stockFilter

            val filtered = shop.products.filter { product ->
                val matchesQuery = query.isEmpty() ||
                        product.name.lowercase().contains(query) ||
                        product.category.lowercase().contains(query)

                val matchesStock = when (filter) {
                    ProductStockFilter.ALL -> true
                    ProductStockFilter.AVAILABLE -> product.isAvailable
                    ProductStockFilter.OUT_OF_STOCK -> !product.isAvailable
                }

                matchesQuery && matchesStock
            }

            state.copy(filteredProducts = filtered)
        }
    }
}
