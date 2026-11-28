package com.nearnest.app.features.seller.orders

data class SellerOrdersUiState(
    val selectedFilter: SellerOrderStatus = SellerOrderStatus.ALL,
    val allOrders: List<SellerOrderModel> = emptyList(),
    val filteredOrders: List<SellerOrderModel> = emptyList(),
    val selectedOrderForDetails: SellerOrderModel? = null,
    val snackbarMessage: String? = null
) {
    val newOrdersCount: Int
        get() = allOrders.count { it.status == SellerOrderStatus.NEW }
}
