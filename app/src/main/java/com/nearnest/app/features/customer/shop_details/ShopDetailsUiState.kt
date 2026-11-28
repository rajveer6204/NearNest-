package com.nearnest.app.features.customer.shop_details

enum class ProductStockFilter(val label: String) {
    ALL("All"),
    AVAILABLE("Available"),
    OUT_OF_STOCK("Out of Stock")
}

data class ShopDetailsUiState(
    val shopInfo: ShopDetailInfo? = null,
    val searchQuery: String = "",
    val stockFilter: ProductStockFilter = ProductStockFilter.ALL,
    val filteredProducts: List<ShopProductModel> = emptyList(),
    val snackbarMessage: String? = null
)
