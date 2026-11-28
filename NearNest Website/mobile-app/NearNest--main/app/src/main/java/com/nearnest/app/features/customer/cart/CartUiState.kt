package com.nearnest.app.features.customer.cart

data class ShopCartGroup(
    val shopId: String,
    val shopName: String,
    val items: List<CartItem>
) {
    val shopSubtotal: Int
        get() = items.sumOf { it.itemSubtotal }

    val shopSubtotalFormatted: String
        get() = "₹$shopSubtotal"
}

data class CartUiState(
    val cartItems: List<CartItem> = emptyList(),
    val shopGroups: List<ShopCartGroup> = emptyList(),
    val mockDeliveryFee: Int = 30,
    val snackbarMessage: String? = null,
    val itemToRemove: CartItem? = null
) {
    val totalItemsCount: Int
        get() = cartItems.sumOf { it.quantity }

    val itemsSubtotal: Int
        get() = cartItems.sumOf { it.itemSubtotal }

    val deliveryFee: Int
        get() = if (cartItems.isEmpty()) 0 else mockDeliveryFee

    val grandTotal: Int
        get() = itemsSubtotal + deliveryFee

    val subtotalFormatted: String
        get() = "₹$itemsSubtotal"

    val deliveryFeeFormatted: String
        get() = "₹$deliveryFee"

    val grandTotalFormatted: String
        get() = "₹$grandTotal"

    val isEmpty: Boolean
        get() = cartItems.isEmpty()
}
