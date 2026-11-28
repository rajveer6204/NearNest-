package com.nearnest.app.features.customer.checkout

import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import com.nearnest.app.features.customer.cart.CartRepository
import com.nearnest.app.features.customer.cart.ShopCartGroup
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.update
import kotlinx.coroutines.launch

class CheckoutViewModel : ViewModel() {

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
        if (_uiState.value.isEmpty) return
        _uiState.update { it.copy(isOrderConfirmedDialogVisible = true) }
    }

    fun dismissOrderConfirmedDialog() {
        _uiState.update { it.copy(isOrderConfirmedDialogVisible = false) }
    }

    fun clearSnackbarMessage() {
        _uiState.update { it.copy(snackbarMessage = null) }
    }
}
