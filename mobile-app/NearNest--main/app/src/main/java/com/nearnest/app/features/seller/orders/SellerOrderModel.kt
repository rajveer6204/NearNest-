package com.nearnest.app.features.seller.orders

enum class SellerOrderStatus(val label: String) {
    ALL("All"),
    NEW("New"),
    ACCEPTED("Accepted"),
    PREPARING("Preparing"),
    READY("Ready"),
    COMPLETED("Completed"),
    CANCELLED("Cancelled")
}

data class SellerOrderItem(
    val productId: String,
    val name: String,
    val quantity: Int,
    val priceInRupees: Int,
    val unitInfo: String
) {
    val subtotalFormatted: String
        get() = "₹${priceInRupees * quantity}"
}

data class SellerOrderModel(
    val orderId: String,
    val customerName: String,
    val customerPhone: String = "+91 98765 43210",
    val deliveryAddress: String = "Flat 302, Green Heights, Sector 12, Main Road, New Delhi",
    val orderTime: String,
    val status: SellerOrderStatus,
    val paymentMethod: String = "Cash on Delivery (COD)",
    val totalAmountRupees: Int,
    val items: List<SellerOrderItem>
) {
    val itemsCount: Int
        get() = items.sumOf { it.quantity }

    val totalFormatted: String
        get() = "₹$totalAmountRupees"

    val itemsSummary: String
        get() = items.joinToString(", ") { "${it.quantity}x ${it.name}" }
}
