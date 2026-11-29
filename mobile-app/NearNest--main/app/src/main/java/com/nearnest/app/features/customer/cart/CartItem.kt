package com.nearnest.app.features.customer.cart

data class CartItem(
    val id: String,
    val productId: String,
    val productName: String,
    val shopId: String,
    val shopName: String,
    val priceInRupees: Int,
    val quantity: Int = 1,
    val unitInfo: String = "1 Unit",
    val category: String = "General"
) {
    val itemSubtotal: Int
        get() = priceInRupees * quantity

    val priceFormatted: String
        get() = "₹$priceInRupees"

    val subtotalFormatted: String
        get() = "₹$itemSubtotal"
}
