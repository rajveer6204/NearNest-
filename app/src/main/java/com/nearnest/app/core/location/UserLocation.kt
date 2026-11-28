package com.nearnest.app.core.location

data class UserLocation(
    val latitude: Double,
    val longitude: Double,
    val addressName: String = "Detected Location"
)
