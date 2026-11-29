package com.nearnest.app.features.customer.cart

import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.update
import kotlinx.coroutines.launch

class CartViewModel : ViewModel() {

    private val _uiState = MutableStateFlow(CartUiState())
    val uiState: StateFlow<CartUiState> = _uiState.asStateFlow()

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

    fun incrementQuantity(cartItemId: String) {
        val item = _uiState.value.cartItems.find { it.id == cartItemId } ?: return
        CartRepository.updateQuantity(cartItemId, item.quantity + 1)
    }

    fun decrementQuantity(cartItemId: String) {
        val item = _uiState.value.cartItems.find { it.id == cartItemId } ?: return
        if (item.quantity > 1) {
            CartRepository.updateQuantity(cartItemId, item.quantity - 1)
        } else {
            // Prompt removal confirmation
            _uiState.update { it.copy(itemToRemove = item) }
        }
    }

    fun requestRemoveItem(item: CartItem) {
        _uiState.update { it.copy(itemToRemove = item) }
    }

    fun confirmRemoveItem() {
        val item = _uiState.value.itemToRemove ?: return
        CartRepository.removeItem(item.id)
        _uiState.update {
            it.copy(
                itemToRemove = null,
                snackbarMessage = "Removed '${item.productName}' from cart"
            )
        }
    }

    fun dismissRemoveConfirmation() {
        _uiState.update { it.copy(itemToRemove = null) }
    }

    fun clearSnackbarMessage() {
        _uiState.update { it.copy(snackbarMessage = null) }
    }
}
