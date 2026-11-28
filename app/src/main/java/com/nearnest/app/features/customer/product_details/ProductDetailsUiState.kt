package com.nearnest.app.features.customer.product_details

data class ProductDetailsUiState(
    val product: ProductDetailInfo? = null,
    val quantity: Int = 1,
    val snackbarMessage: String? = null
) {
    val totalPriceRupees: Int
        get() = (product?.priceInRupees ?: 0) * quantity

    val totalPriceFormatted: String
        get() = "₹$totalPriceRupees"
}
