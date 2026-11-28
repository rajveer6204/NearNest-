package com.nearnest.app.features.customer.shop_details

data class ShopProductModel(
    val id: String,
    val name: String,
    val category: String,
    val priceInRupees: Int,
    val isAvailable: Boolean = true,
    val quantityInfo: String = "1 Unit"
) {
    val priceFormatted: String
        get() = "₹$priceInRupees"
}

data class ShopDetailInfo(
    val id: String,
    val name: String,
    val category: String,
    val rating: Double,
    val reviewCount: Int,
    val distance: String,
    val isOpen: Boolean,
    val description: String,
    val address: String,
    val operatingHours: String,
    val products: List<ShopProductModel>
)
