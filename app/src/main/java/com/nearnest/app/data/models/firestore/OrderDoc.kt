package com.nearnest.app.data.models.firestore

import com.google.firebase.firestore.IgnoreExtraProperties

@IgnoreExtraProperties
data class OrderDoc(
    val orderId: String = "",
    val customerUid: String = "",
    val customerName: String = "",
    val customerPhone: String = "",
    val shopId: String = "",
    val shopName: String = "",
    val sellerUid: String = "",
    val items: List<OrderItemDoc> = emptyList(),
    val subtotal: Double = 0.0,
    val deliveryFee: Double = 0.0,
    val totalAmount: Double = 0.0,
    val deliveryAddress: String = "",
    val paymentMethod: String = "Cash on Delivery (COD)",
    val paymentStatus: String = "PENDING",
    val orderStatus: String = "PENDING", // PENDING, CONFIRMED, PREPARING, READY, DELIVERED, CANCELLED
    val createdAt: Long = System.currentTimeMillis(),
    val updatedAt: Long = System.currentTimeMillis()
)
