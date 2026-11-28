package com.nearnest.app.features.customer.orders

enum class OrderStatus(val label: String) {
    ALL("All"),
    PENDING("Pending"),
    CONFIRMED("Confirmed"),
    PREPARING("Preparing"),
    READY("Ready"),
    DELIVERED("Delivered"),
    CANCELLED("Cancelled")
}

data class OrderItemModel(
    val productId: String,
    val name: String,
    val quantity: Int,
    val priceInRupees: Int,
    val unitInfo: String
) {
    val subtotalFormatted: String
        get() = "₹${priceInRupees * quantity}"
}

data class CustomerOrderModel(
    val orderId: String,
    val shopId: String,
    val shopName: String,
    val orderDate: String,
    val status: OrderStatus,
    val totalAmountRupees: Int,
    val items: List<OrderItemModel>,
    val deliveryAddress: String = "Flat 302, Green Heights, Sector 12, Main Road, New Delhi",
    val estimatedDeliveryTime: String = "20 - 30 mins"
) {
    val itemsCount: Int
        get() = items.sumOf { it.quantity }

    val totalFormatted: String
        get() = "₹$totalAmountRupees"

    val itemsSummary: String
        get() = items.joinToString(", ") { "${it.quantity}x ${it.name}" }
}
