package com.nearnest.app.data.models.firestore

import com.google.firebase.firestore.IgnoreExtraProperties

@IgnoreExtraProperties
data class FirestoreShop(
    val shopId: String = "",
    val ownerUid: String = "",
    val shopName: String = "",
    val category: String = "",
    val description: String = "",
    val address: String = "",
    val latitude: Double = 0.0,
    val longitude: Double = 0.0,
    val isOpen: Boolean = true,
    val approvalStatus: String = "PENDING"
)
