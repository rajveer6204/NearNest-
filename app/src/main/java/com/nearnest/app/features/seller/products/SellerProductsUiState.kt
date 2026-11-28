package com.nearnest.app.features.seller.products

enum class SellerProductFilter(val label: String) {
    ALL("All"),
    AVAILABLE("Available"),
    OUT_OF_STOCK("Out of Stock"),
    UNAVAILABLE("Unavailable")
}

data class SellerProductsUiState(
    val searchQuery: String = "",
    val filterOption: SellerProductFilter = SellerProductFilter.ALL,
    val productsList: List<SellerProductModel> = emptyList(),
    val filteredProducts: List<SellerProductModel> = emptyList(),
    val productToDelete: SellerProductModel? = null,
    val snackbarMessage: String? = null
)
