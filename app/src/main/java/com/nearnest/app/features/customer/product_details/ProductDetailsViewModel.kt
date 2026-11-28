package com.nearnest.app.features.customer.product_details

import androidx.lifecycle.ViewModel
import com.nearnest.app.features.customer.cart.CartRepository
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.update

class ProductDetailsViewModel : ViewModel() {

    private val _uiState = MutableStateFlow(ProductDetailsUiState())
    val uiState: StateFlow<ProductDetailsUiState> = _uiState.asStateFlow()

    fun loadProductDetails(productId: String) {
        val product = ProductDetailsMockData.getProductById(productId)
        _uiState.update {
            it.copy(
                product = product,
                quantity = 1
            )
        }
    }

    fun incrementQuantity() {
        _uiState.update {
            it.copy(quantity = it.quantity + 1)
        }
    }

    fun decrementQuantity() {
        _uiState.update {
            val newQty = if (it.quantity > 1) it.quantity - 1 else 1
            it.copy(quantity = newQty)
        }
    }

    fun onAddToCartClicked() {
        val state = _uiState.value
        val product = state.product ?: return
        val qty = state.quantity

        CartRepository.addToCart(
            productId = product.id,
            productName = product.name,
            shopId = product.shopId,
            shopName = product.shopName,
            priceInRupees = product.priceInRupees,
            quantity = qty,
            unitInfo = product.unitInfo,
            category = product.category
        )

        _uiState.update {
            it.copy(snackbarMessage = "Added $qty x '${product.name}' to cart!")
        }
    }

    fun clearSnackbarMessage() {
        _uiState.update { it.copy(snackbarMessage = null) }
    }
}
