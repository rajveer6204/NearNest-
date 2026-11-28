package com.nearnest.app.features.customer.product_details

data class ProductDetailInfo(
    val id: String,
    val name: String,
    val category: String,
    val priceInRupees: Int,
    val unitInfo: String,
    val isAvailable: Boolean = true,
    val description: String,
    val shopId: String,
    val shopName: String,
    val shopCategory: String,
    val shopRating: Double,
    val shopDistance: String,
    val isShopOpen: Boolean
) {
    val priceFormatted: String
        get() = "₹$priceInRupees"
}
