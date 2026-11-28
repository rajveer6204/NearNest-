package com.nearnest.app.features.seller.orders

import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.update
import kotlinx.coroutines.launch

class SellerOrdersViewModel : ViewModel() {

    private val _uiState = MutableStateFlow(SellerOrdersUiState())
    val uiState: StateFlow<SellerOrdersUiState> = _uiState.asStateFlow()

    init {
        viewModelScope.launch {
            SellerOrdersRepository.orders.collect { list ->
                _uiState.update { state ->
                    state.copy(
                        allOrders = list,
                        selectedOrderForDetails = state.selectedOrderForDetails?.let { current ->
                            list.find { it.orderId == current.orderId }
                        }
                    )
                }
                applyFilter()
            }
        }
    }

    fun onFilterSelected(status: SellerOrderStatus) {
        _uiState.update { it.copy(selectedFilter = status) }
        applyFilter()
    }

    fun updateOrderStatus(orderId: String, newStatus: SellerOrderStatus) {
        SellerOrdersRepository.updateOrderStatus(orderId, newStatus)
        val statusMessage = when (newStatus) {
            SellerOrderStatus.ACCEPTED -> "Order #$orderId ACCEPTED successfully!"
            SellerOrderStatus.PREPARING -> "Order #$orderId marked as PREPARING."
            SellerOrderStatus.READY -> "Order #$orderId marked as READY for pickup/delivery."
            SellerOrderStatus.COMPLETED -> "Order #$orderId COMPLETED!"
            SellerOrderStatus.CANCELLED -> "Order #$orderId REJECTED/CANCELLED."
            else -> "Updated Order #$orderId status."
        }
        _uiState.update { it.copy(snackbarMessage = statusMessage) }
    }

    fun onViewDetailsClicked(order: SellerOrderModel) {
        _uiState.update { it.copy(selectedOrderForDetails = order) }
    }

    fun dismissOrderDetails() {
        _uiState.update { it.copy(selectedOrderForDetails = null) }
    }

    fun clearSnackbarMessage() {
        _uiState.update { it.copy(snackbarMessage = null) }
    }

    private fun applyFilter() {
        _uiState.update { state ->
            val filter = state.selectedFilter
            val filtered = if (filter == SellerOrderStatus.ALL) {
                state.allOrders
            } else {
                state.allOrders.filter { it.status == filter }
            }
            state.copy(filteredOrders = filtered)
        }
    }
}
