package com.nearnest.app.features.customer.search

import androidx.lifecycle.ViewModel
import com.nearnest.app.features.customer.cart.CartRepository
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.update

class CustomerSearchViewModel : ViewModel() {

    private val _uiState = MutableStateFlow(
        CustomerSearchUiState(
            popularSearches = CustomerSearchMockData.popularSearches,
            categories = CustomerSearchMockData.categories,
            allProducts = CustomerSearchMockData.products,
            searchResults = CustomerSearchMockData.products
        )
    )
    val uiState: StateFlow<CustomerSearchUiState> = _uiState.asStateFlow()

    fun onSearchQueryChanged(query: String) {
        _uiState.update { it.copy(searchQuery = query) }
        applySearchFilter()
    }

    fun clearSearchQuery() {
        _uiState.update {
            it.copy(
                searchQuery = "",
                selectedCategory = null
            )
        }
        applySearchFilter()
    }

    fun onPopularSearchClicked(keyword: String) {
        _uiState.update {
            it.copy(
                searchQuery = keyword,
                selectedCategory = null
            )
        }
        applySearchFilter()
    }

    fun onCategorySelected(categoryName: String) {
        _uiState.update {
            if (it.selectedCategory == categoryName) {
                it.copy(selectedCategory = null)
            } else {
                it.copy(selectedCategory = categoryName)
            }
        }
        applySearchFilter()
    }

    fun onAddProductClicked(product: CustomerSearchProductModel) {
        CartRepository.addToCart(
            productId = product.id,
            productName = product.name,
            shopId = "s1",
            shopName = product.shopName,
            priceInRupees = product.priceInRupees,
            quantity = 1,
            unitInfo = "1 Unit",
            category = product.category
        )
        _uiState.update {
            it.copy(snackbarMessage = "Added '${product.name}' to cart!")
        }
    }

    fun clearSnackbarMessage() {
        _uiState.update { it.copy(snackbarMessage = null) }
    }

    private fun applySearchFilter() {
        _uiState.update { state ->
            val query = state.searchQuery.trim().lowercase()
            val category = state.selectedCategory

            val filtered = state.allProducts.filter { product ->
                val matchesQuery = query.isEmpty() ||
                        product.name.lowercase().contains(query) ||
                        product.category.lowercase().contains(query) ||
                        product.shopName.lowercase().contains(query)

                val matchesCategory = category == null ||
                        product.category.equals(category, ignoreCase = true) ||
                        product.category.contains(category, ignoreCase = true)

                matchesQuery && matchesCategory
            }

            state.copy(searchResults = filtered)
        }
    }
}
