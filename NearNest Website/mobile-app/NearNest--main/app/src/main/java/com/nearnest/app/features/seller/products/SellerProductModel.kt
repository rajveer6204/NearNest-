package com.nearnest.app.features.seller.products

data class SellerProductModel(
    val id: String,
    val name: String,
    val category: String,
    val description: String,
    val priceInRupees: Int,
    val unit: String,
    val stockQuantity: Int,
    val isAvailable: Boolean = true
) {
    val priceFormatted: String
        get() = "₹$priceInRupees"

    val stockStatusLabel: String
        get() = when {
            stockQuantity == 0 -> "Out of Stock"
            stockQuantity <= 5 -> "Low Stock ($stockQuantity left)"
            else -> "In Stock ($stockQuantity)"
        }
}
