package com.nearnest.app.features.customer.search

data class CustomerSearchProductModel(
    val id: String,
    val name: String,
    val category: String,
    val shopName: String,
    val priceInRupees: Int,
    val isAvailable: Boolean = true
) {
    val priceFormatted: String
        get() = "₹$priceInRupees"
}
