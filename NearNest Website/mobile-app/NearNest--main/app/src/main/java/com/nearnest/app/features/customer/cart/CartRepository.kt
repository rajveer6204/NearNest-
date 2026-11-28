package com.nearnest.app.features.customer.cart

import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.update

object CartRepository {

    private val _cartItems = MutableStateFlow<List<CartItem>>(emptyList())
    val cartItems: StateFlow<List<CartItem>> = _cartItems.asStateFlow()

    fun addToCart(
        productId: String,
        productName: String,
        shopId: String,
        shopName: String,
        priceInRupees: Int,
        quantity: Int = 1,
        unitInfo: String = "1 Unit",
        category: String = "General"
    ) {
        _cartItems.update { currentList ->
            val existingIndex = currentList.indexOfFirst { it.productId == productId && it.shopId == shopId }
            if (existingIndex != -1) {
                // Update quantity of existing product
                currentList.mapIndexed { index, item ->
                    if (index == existingIndex) {
                        item.copy(quantity = item.quantity + quantity)
                    } else {
                        item
                    }
                }
            } else {
                // Add new item
                val newItem = CartItem(
                    id = "cart_${System.currentTimeMillis()}_${productId}",
                    productId = productId,
                    productName = productName,
                    shopId = shopId,
                    shopName = shopName,
                    priceInRupees = priceInRupees,
                    quantity = quantity,
                    unitInfo = unitInfo,
                    category = category
                )
                currentList + newItem
            }
        }
    }

    fun updateQuantity(cartItemId: String, newQuantity: Int) {
        if (newQuantity < 1) return
        _cartItems.update { currentList ->
            currentList.map { item ->
                if (item.id == cartItemId) {
                    item.copy(quantity = newQuantity)
                } else {
                    item
                }
            }
        }
    }

    fun removeItem(cartItemId: String) {
        _cartItems.update { currentList ->
            currentList.filterNot { it.id == cartItemId }
        }
    }

    fun clearCart() {
        _cartItems.value = emptyList()
    }

    fun getCartCount(): Int {
        return _cartItems.value.sumOf { it.quantity }
    }
}
