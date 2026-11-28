package com.nearnest.app.features.customer.orders

import androidx.lifecycle.ViewModel
import com.nearnest.app.features.customer.cart.CartRepository
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.update

class CustomerOrdersViewModel : ViewModel() {

    private val _uiState = MutableStateFlow(
        CustomerOrdersUiState(
            allOrders = CustomerOrdersMockData.sampleOrders,
            filteredOrders = CustomerOrdersMockData.sampleOrders
        )
    )
    val uiState: StateFlow<CustomerOrdersUiState> = _uiState.asStateFlow()

    fun onFilterSelected(status: OrderStatus) {
        _uiState.update { state ->
            val filtered = if (status == OrderStatus.ALL) {
                state.allOrders
            } else {
                state.allOrders.filter { it.status == status }
            }
            state.copy(
                selectedFilter = status,
                filteredOrders = filtered
            )
        }
    }

    fun onViewDetailsClicked(order: CustomerOrderModel) {
        _uiState.update { it.copy(selectedOrderForDetails = order) }
    }

    fun dismissOrderDetails() {
        _uiState.update { it.copy(selectedOrderForDetails = null) }
    }

    fun onReorderClicked(order: CustomerOrderModel) {
        order.items.forEach { item ->
            CartRepository.addToCart(
                productId = item.productId,
                productName = item.name,
                shopId = order.shopId,
                shopName = order.shopName,
                priceInRupees = item.priceInRupees,
                quantity = item.quantity,
                unitInfo = item.unitInfo
            )
        }
        _uiState.update {
            it.copy(snackbarMessage = "Added ${order.itemsCount} items from Order #${order.orderId} to your cart!")
        }
    }

    fun clearSnackbarMessage() {
        _uiState.update { it.copy(snackbarMessage = null) }
    }
}
