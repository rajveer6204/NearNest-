package com.nearnest.app.data.models.firestore

import com.google.firebase.firestore.IgnoreExtraProperties

@IgnoreExtraProperties
data class FirestoreProduct(
    val productId: String = "",
    val shopId: String = "",
    val name: String = "",
    val category: String = "",
    val description: String = "",
    val price: Double = 0.0,
    val unit: String = "",
    val stockQuantity: Int = 0,
    val imageUrl: String? = null,
    val isAvailable: Boolean = true
)
