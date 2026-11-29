package com.nearnest.app.data.models

data class Product(
    val id: String,
    val shopId: String,
    val title: String,
    val description: String,
    val price: Double,
    val imageUrl: String? = null
)
