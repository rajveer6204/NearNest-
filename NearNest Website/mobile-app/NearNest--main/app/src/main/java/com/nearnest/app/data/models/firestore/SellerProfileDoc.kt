package com.nearnest.app.data.models.firestore

import com.google.firebase.firestore.IgnoreExtraProperties

@IgnoreExtraProperties
data class SellerProfileDoc(
    val uid: String = "",
    val ownerName: String = "",
    val email: String = "",
    val phone: String = "",
    val shopName: String = "",
    val shopCategory: String = "",
    val shopAddress: String = "",
    val approvalStatus: String = "PENDING",
    val sellerApprovalId: String = "",
    val createdAt: Long = System.currentTimeMillis()
)
