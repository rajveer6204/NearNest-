package com.nearnest.app.features.customer.orders

import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import com.google.firebase.auth.FirebaseAuth
import com.nearnest.app.data.models.firestore.OrderDoc
import com.nearnest.app.data.repositories.firestore.FirestoreOrderRepository
import com.nearnest.app.data.repositories.firestore.OrderRepository
import com.nearnest.app.features.customer.cart.CartRepository
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.update
import kotlinx.coroutines.launch
import java.text.SimpleDateFormat
import java.util.Date
import java.util.Locale

class CustomerOrdersViewModel(
    private val orderRepository: OrderRepository = FirestoreOrderRepository(),
    private val firebaseAuth: FirebaseAuth = FirebaseAuth.getInstance()
) : ViewModel() {

    private val _uiState = MutableStateFlow(
        CustomerOrdersUiState(
            allOrders = CustomerOrdersMockData.sampleOrders,
            filteredOrders = CustomerOrdersMockData.sampleOrders
        )
    )
    val uiState: StateFlow<CustomerOrdersUiState> = _uiState.asStateFlow()

    init {
        observeCustomerOrders()
    }

    private fun observeCustomerOrders() {
        val currentUser = firebaseAuth.currentUser
        val customerUid = currentUser?.uid ?: ""

        if (customerUid.isNotBlank()) {
            viewModelScope.launch {
                orderRepository.getCustomerOrders(customerUid).collect { result ->
                    if (result.isSuccess) {
                        val firestoreOrders = result.getOrDefault(emptyList())
                        if (firestoreOrders.isNotEmpty()) {
                            val convertedList = firestoreOrders.map { doc -> mapOrderDocToCustomerModel(doc) }
                            _uiState.update { state ->
                                state.copy(
                                    allOrders = convertedList
                                )
                            }
                            applyFilter()
                        }
                    }
                }
            }
        }
    }

    fun onFilterSelected(status: OrderStatus) {
        _uiState.update { it.copy(selectedFilter = status) }
        applyFilter()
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

    private fun applyFilter() {
        _uiState.update { state ->
            val status = state.selectedFilter
            val filtered = if (status == OrderStatus.ALL) {
                state.allOrders
            } else {
                state.allOrders.filter { it.status == status }
            }
            state.copy(filteredOrders = filtered)
        }
    }

    private fun mapOrderDocToCustomerModel(doc: OrderDoc): CustomerOrderModel {
        val dateFormat = SimpleDateFormat("dd MMM yyyy, hh:mm a", Locale.getDefault())
        val formattedDate = dateFormat.format(Date(doc.createdAt))

        val mappedStatus = when (doc.orderStatus.uppercase()) {
            "CONFIRMED" -> OrderStatus.CONFIRMED
            "PREPARING" -> OrderStatus.PREPARING
            "READY" -> OrderStatus.READY
            "DELIVERED" -> OrderStatus.DELIVERED
            "CANCELLED" -> OrderStatus.CANCELLED
            else -> OrderStatus.PENDING
        }

        val mappedItems = doc.items.map { item ->
            OrderItemModel(
                productId = item.productId,
                name = item.productName,
                quantity = item.quantity,
                priceInRupees = item.priceAtOrder.toInt(),
                unitInfo = item.unit
            )
        }

        return CustomerOrderModel(
            orderId = doc.orderId,
            shopId = doc.shopId,
            shopName = doc.shopName,
            orderDate = formattedDate,
            status = mappedStatus,
            totalAmountRupees = doc.totalAmount.toInt(),
            items = mappedItems,
            deliveryAddress = doc.deliveryAddress
        )
    }
}
