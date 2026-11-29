package com.nearnest.app.features.customer.checkout

import com.nearnest.app.features.customer.cart.CartItem
import com.nearnest.app.features.customer.cart.ShopCartGroup

data class DeliveryAddressModel(
    val fullName: String = "Rahul Sharma",
    val phoneNumber: String = "+91 98765 43210",
    val houseFlatNo: String = "Flat 302, Green Heights",
    val streetLocality: String = "Sector 12, Main Road",
    val city: String = "New Delhi",
    val state: String = "Delhi",
    val pinCode: String = "110001"
) {
    val fullAddressFormatted: String
        get() = "$houseFlatNo, $streetLocality, $city, $state - $pinCode"
}

enum class PaymentMethodOption(val label: String, val description: String) {
    CASH_ON_DELIVERY("Cash on Delivery (COD)", "Pay with cash when your neighborhood shop delivers"),
    UPI("UPI (GPay / PhonePe / Paytm)", "Instant payment using any UPI app"),
    CARD("Credit / Debit Card", "Pay securely with Visa, Mastercard or RuPay")
}

data class CheckoutUiState(
    val address: DeliveryAddressModel = DeliveryAddressModel(),
    val cartItems: List<CartItem> = emptyList(),
    val shopGroups: List<ShopCartGroup> = emptyList(),
    val selectedPaymentMethod: PaymentMethodOption = PaymentMethodOption.CASH_ON_DELIVERY,
    val mockDeliveryFee: Int = 30,
    val mockDiscount: Int = 0,
    val estimatedDeliveryTime: String = "25 - 35 mins",
    val isLoading: Boolean = false,
    val isAddressDialogVisible: Boolean = false,
    val isOrderConfirmedDialogVisible: Boolean = false,
    val lastCreatedOrderIds: List<String> = emptyList(),
    val snackbarMessage: String? = null
) {
    val totalItemsCount: Int
        get() = cartItems.sumOf { it.quantity }

    val itemsSubtotal: Int
        get() = cartItems.sumOf { it.itemSubtotal }

    val deliveryFee: Int
        get() = if (cartItems.isEmpty()) 0 else mockDeliveryFee

    val grandTotal: Int
        get() = (itemsSubtotal + deliveryFee - mockDiscount).coerceAtLeast(0)

    val subtotalFormatted: String
        get() = "₹$itemsSubtotal"

    val deliveryFeeFormatted: String
        get() = "₹$deliveryFee"

    val discountFormatted: String
        get() = "₹$mockDiscount"

    val grandTotalFormatted: String
        get() = "₹$grandTotal"

    val isEmpty: Boolean
        get() = cartItems.isEmpty()
}
