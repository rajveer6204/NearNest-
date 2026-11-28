package com.nearnest.app.features.customer.orders

data class CustomerOrdersUiState(
    val selectedFilter: OrderStatus = OrderStatus.ALL,
    val allOrders: List<CustomerOrderModel> = emptyList(),
    val filteredOrders: List<CustomerOrderModel> = emptyList(),
    val selectedOrderForDetails: CustomerOrderModel? = null,
    val snackbarMessage: String? = null
)
