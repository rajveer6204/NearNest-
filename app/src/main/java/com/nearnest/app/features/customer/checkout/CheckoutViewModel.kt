package com.nearnest.app.features.customer.checkout

import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import com.google.firebase.auth.FirebaseAuth
import com.nearnest.app.data.models.firestore.OrderDoc
import com.nearnest.app.data.models.firestore.OrderItemDoc
import com.nearnest.app.data.repositories.firestore.FirestoreOrderRepository
import com.nearnest.app.data.repositories.firestore.OrderRepository
import com.nearnest.app.features.customer.cart.CartRepository
import com.nearnest.app.features.customer.cart.ShopCartGroup
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.update
import kotlinx.coroutines.launch

class CheckoutViewModel(
    private val orderRepository: OrderRepository = FirestoreOrderRepository(),
    private val firebaseAuth: FirebaseAuth = FirebaseAuth.getInstance()
) : ViewModel() {

    private val _uiState = MutableStateFlow(CheckoutUiState())
    val uiState: StateFlow<CheckoutUiState> = _uiState.asStateFlow()

    init {
        viewModelScope.launch {
            CartRepository.cartItems.collect { items ->
                val groups = items.groupBy { it.shopId }.map { (shopId, shopItems) ->
                    val shopName = shopItems.firstOrNull()?.shopName ?: "Shop"
                    ShopCartGroup(
                        shopId = shopId,
                        shopName = shopName,
                        items = shopItems
                    )
                }
                _uiState.update {
                    it.copy(
                        cartItems = items,
                        shopGroups = groups
                    )
                }
            }
        }
    }

    fun onPaymentMethodSelected(option: PaymentMethodOption) {
        _uiState.update { it.copy(selectedPaymentMethod = option) }
        if (option != PaymentMethodOption.CASH_ON_DELIVERY) {
            _uiState.update {
                it.copy(snackbarMessage = "${option.label} payment integration will be connected in a future phase.")
            }
        }
    }

    fun openAddressDialog() {
        _uiState.update { it.copy(isAddressDialogVisible = true) }
    }

    fun dismissAddressDialog() {
        _uiState.update { it.copy(isAddressDialogVisible = false) }
    }

    fun onPlaceOrderClicked() {
        val state = _uiState.value
        if (state.isEmpty || state.isLoading) return

        _uiState.update { it.copy(isLoading = true) }

        val currentUser = firebaseAuth.currentUser
        val customerUid = currentUser?.uid ?: "cust_anon_${System.currentTimeMillis()}"
        val customerName = currentUser?.displayName ?: state.address.fullName

        // Group multi-shop cart items into individual OrderDoc instances per shop
        val ordersToCreate = state.shopGroups.map { group ->
            val groupSubtotal = group.items.sumOf { it.itemSubtotal }.toDouble()
            val groupDeliveryFee = state.mockDeliveryFee.toDouble()
            val groupTotal = groupSubtotal + groupDeliveryFee

            val orderItems = group.items.map { item ->
                OrderItemDoc(
                    productId = item.productId,
                    productName = item.productName,
                    productImage = "",
                    quantity = item.quantity,
                    unit = item.unitInfo,
                    priceAtOrder = item.priceInRupees.toDouble(),
                    itemSubtotal = item.itemSubtotal.toDouble()
                )
            }

            val randomNum = (10000..99999).random()
            OrderDoc(
                orderId = "NN-$randomNum",
                customerUid = customerUid,
                customerName = customerName,
                customerPhone = state.address.phoneNumber,
                shopId = group.shopId,
                shopName = group.shopName,
                sellerUid = "",
                items = orderItems,
                subtotal = groupSubtotal,
                deliveryFee = groupDeliveryFee,
                totalAmount = groupTotal,
                deliveryAddress = state.address.fullAddressFormatted,
                paymentMethod = state.selectedPaymentMethod.label,
                paymentStatus = "PENDING",
                orderStatus = "PENDING",
                createdAt = System.currentTimeMillis(),
                updatedAt = System.currentTimeMillis()
            )
        }

        viewModelScope.launch {
            val result = orderRepository.createOrders(ordersToCreate)
            if (result.isSuccess) {
                val createdIds = result.getOrDefault(emptyList())
                // Clear cart only after successful order creation
                CartRepository.clearCart()
                _uiState.update {
                    it.copy(
                        isLoading = false,
                        isOrderConfirmedDialogVisible = true,
                        lastCreatedOrderIds = createdIds,
                        snackbarMessage = "Order placed successfully!"
                    )
                }
            } else {
                _uiState.update {
                    it.copy(
                        isLoading = false,
                        snackbarMessage = "Failed to place order: ${result.exceptionOrNull()?.localizedMessage}"
                    )
                }
            }
        }
    }

    fun dismissOrderConfirmedDialog() {
        _uiState.update { it.copy(isOrderConfirmedDialogVisible = false) }
    }

    fun clearSnackbarMessage() {
        _uiState.update { it.copy(snackbarMessage = null) }
    }
}
