package com.nearnest.app.data.models.firestore

import com.google.firebase.firestore.IgnoreExtraProperties

@IgnoreExtraProperties
data class OrderItemDoc(
    val productId: String = "",
    val productName: String = "",
    val productImage: String = "",
    val quantity: Int = 1,
    val unit: String = "1 Unit",
    val priceAtOrder: Double = 0.0,
    val itemSubtotal: Double = 0.0
)
