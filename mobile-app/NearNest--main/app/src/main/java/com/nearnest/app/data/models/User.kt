package com.nearnest.app.data.models

data class User(
    val id: String,
    val name: String,
    val email: String,
    val role: String // "CUSTOMER", "SELLER", "ADMIN"
)
