package com.nearnest.app.features.seller.orders

import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import com.google.firebase.auth.FirebaseAuth
import com.nearnest.app.data.models.firestore.OrderDoc
import com.nearnest.app.data.repositories.firestore.FirestoreOrderRepository
import com.nearnest.app.data.repositories.firestore.OrderRepository
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.update
import kotlinx.coroutines.launch
import java.text.SimpleDateFormat
import java.util.Date
import java.util.Locale

class SellerOrdersViewModel(
    private val orderRepository: OrderRepository = FirestoreOrderRepository(),
    private val firebaseAuth: FirebaseAuth = FirebaseAuth.getInstance()
) : ViewModel() {

    private val _uiState = MutableStateFlow(SellerOrdersUiState())
    val uiState: StateFlow<SellerOrdersUiState> = _uiState.asStateFlow()

    init {
        observeSellerOrders()
    }

    private fun observeSellerOrders() {
        val currentSellerUid = firebaseAuth.currentUser?.uid ?: ""

        viewModelScope.launch {
            // Observe local SellerOrdersRepository or Firestore orders if authenticated
            SellerOrdersRepository.orders.collect { mockList ->
                if (currentSellerUid.isBlank()) {
                    _uiState.update { state ->
                        state.copy(
                            allOrders = mockList,
                            selectedOrderForDetails = state.selectedOrderForDetails?.let { current ->
                                mockList.find { it.orderId == current.orderId }
                            }
                        )
                    }
                    applyFilter()
                }
            }
        }

        if (currentSellerUid.isNotBlank()) {
            viewModelScope.launch {
                orderRepository.getSellerOrdersByUid(currentSellerUid).collect { result ->
                    if (result.isSuccess) {
                        val firestoreOrders = result.getOrDefault(emptyList())
                        if (firestoreOrders.isNotEmpty()) {
                            val convertedList = firestoreOrders.map { doc -> mapOrderDocToSellerModel(doc) }
                            _uiState.update { state ->
                                state.copy(
                                    allOrders = convertedList,
                                    selectedOrderForDetails = state.selectedOrderForDetails?.let { current ->
                                        convertedList.find { it.orderId == current.orderId }
                                    }
                                )
                            }
                            applyFilter()
                        }
                    }
                }
            }
        }
    }

    fun onFilterSelected(status: SellerOrderStatus) {
        _uiState.update { it.copy(selectedFilter = status) }
        applyFilter()
    }

    fun updateOrderStatus(orderId: String, newStatus: SellerOrderStatus) {
        // Local repository update
        SellerOrdersRepository.updateOrderStatus(orderId, newStatus)

        // Firestore update
        viewModelScope.launch {
            val firestoreStatus = when (newStatus) {
                SellerOrderStatus.ACCEPTED -> "CONFIRMED"
                SellerOrderStatus.PREPARING -> "PREPARING"
                SellerOrderStatus.READY -> "READY"
                SellerOrderStatus.COMPLETED -> "DELIVERED"
                SellerOrderStatus.CANCELLED -> "CANCELLED"
                else -> "PENDING"
            }
            orderRepository.updateOrderStatus(orderId, firestoreStatus)
        }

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

    private fun mapOrderDocToSellerModel(doc: OrderDoc): SellerOrderModel {
        val dateFormat = SimpleDateFormat("dd MMM yyyy, hh:mm a", Locale.getDefault())
        val formattedDate = dateFormat.format(Date(doc.createdAt))

        val mappedStatus = when (doc.orderStatus.uppercase()) {
            "CONFIRMED", "ACCEPTED" -> SellerOrderStatus.ACCEPTED
            "PREPARING" -> SellerOrderStatus.PREPARING
            "READY" -> SellerOrderStatus.READY
            "DELIVERED", "COMPLETED" -> SellerOrderStatus.COMPLETED
            "CANCELLED" -> SellerOrderStatus.CANCELLED
            else -> SellerOrderStatus.NEW
        }

        val mappedItems = doc.items.map { item ->
            SellerOrderItem(
                productId = item.productId,
                name = item.productName,
                quantity = item.quantity,
                priceInRupees = item.priceAtOrder.toInt(),
                unitInfo = item.unit
            )
        }

        return SellerOrderModel(
            orderId = doc.orderId,
            customerName = doc.customerName,
            customerPhone = doc.customerPhone,
            deliveryAddress = doc.deliveryAddress,
            orderTime = formattedDate,
            status = mappedStatus,
            paymentMethod = doc.paymentMethod,
            totalAmountRupees = doc.totalAmount.toInt(),
            items = mappedItems
        )
    }
}
