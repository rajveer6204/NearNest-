package com.nearnest.app.features.seller.products

import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.update
import kotlinx.coroutines.launch

class SellerProductsViewModel : ViewModel() {

    private val _uiState = MutableStateFlow(SellerProductsUiState())
    val uiState: StateFlow<SellerProductsUiState> = _uiState.asStateFlow()

    init {
        viewModelScope.launch {
            SellerProductsRepository.products.collect { list ->
                _uiState.update { state ->
                    state.copy(productsList = list)
                }
                applyFilterAndSearch()
            }
        }
    }

    fun onSearchQueryChanged(query: String) {
        _uiState.update { it.copy(searchQuery = query) }
        applyFilterAndSearch()
    }

    fun clearSearchQuery() {
        _uiState.update { it.copy(searchQuery = "") }
        applyFilterAndSearch()
    }

    fun onFilterSelected(filter: SellerProductFilter) {
        _uiState.update { it.copy(filterOption = filter) }
        applyFilterAndSearch()
    }

    fun incrementStock(productId: String) {
        SellerProductsRepository.updateStock(productId, 1)
    }

    fun decrementStock(productId: String) {
        SellerProductsRepository.updateStock(productId, -1)
    }

    fun toggleAvailability(productId: String) {
        SellerProductsRepository.toggleAvailability(productId)
    }

    fun requestDeleteProduct(product: SellerProductModel) {
        _uiState.update { it.copy(productToDelete = product) }
    }

    fun confirmDeleteProduct() {
        val product = _uiState.value.productToDelete ?: return
        SellerProductsRepository.deleteProduct(product.id)
        _uiState.update {
            it.copy(
                productToDelete = null,
                snackbarMessage = "Deleted '${product.name}' successfully"
            )
        }
    }

    fun dismissDeleteDialog() {
        _uiState.update { it.copy(productToDelete = null) }
    }

    fun clearSnackbarMessage() {
        _uiState.update { it.copy(snackbarMessage = null) }
    }

    private fun applyFilterAndSearch() {
        _uiState.update { state ->
            val query = state.searchQuery.trim().lowercase()
            val filter = state.filterOption

            val filtered = state.productsList.filter { item ->
                val matchesQuery = query.isEmpty() ||
                        item.name.lowercase().contains(query) ||
                        item.category.lowercase().contains(query)

                val matchesFilter = when (filter) {
                    SellerProductFilter.ALL -> true
                    SellerProductFilter.AVAILABLE -> item.isAvailable && item.stockQuantity > 0
                    SellerProductFilter.OUT_OF_STOCK -> item.stockQuantity == 0
                    SellerProductFilter.UNAVAILABLE -> !item.isAvailable
                }

                matchesQuery && matchesFilter
            }

            state.copy(filteredProducts = filtered)
        }
    }
}
