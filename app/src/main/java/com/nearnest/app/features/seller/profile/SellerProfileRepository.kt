package com.nearnest.app.features.seller.profile

import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.update

object SellerProfileRepository {

    private val _sellerProfile = MutableStateFlow(SellerProfileModel())
    val sellerProfile: StateFlow<SellerProfileModel> = _sellerProfile.asStateFlow()

    fun updatePersonalInfo(fullName: String, phone: String, email: String) {
        _sellerProfile.update {
            it.copy(
                fullName = fullName,
                phone = phone,
                email = email
            )
        }
    }

    fun updateShopInfo(
        shopName: String,
        shopCategory: String,
        shopDescription: String,
        shopPhone: String,
        shopEmail: String
    ) {
        _sellerProfile.update {
            it.copy(
                shopName = shopName,
                shopCategory = shopCategory,
                shopDescription = shopDescription,
                shopPhone = shopPhone,
                shopEmail = shopEmail
            )
        }
    }

    fun updateShopAddress(
        shopNumber: String,
        buildingName: String,
        street: String,
        locality: String,
        city: String,
        state: String,
        pinCode: String
    ) {
        _sellerProfile.update {
            it.copy(
                shopNumber = shopNumber,
                buildingName = buildingName,
                street = street,
                locality = locality,
                city = city,
                state = state,
                pinCode = pinCode
            )
        }
    }

    fun updateDayTiming(dayName: String, isEnabled: Boolean, openTime: String, closeTime: String) {
        _sellerProfile.update { current ->
            val updatedHours = current.operatingHours.map { timing ->
                if (timing.dayName.equals(dayName, ignoreCase = true)) {
                    timing.copy(isEnabled = isEnabled, openTime = openTime, closeTime = closeTime)
                } else {
                    timing
                }
            }
            current.copy(operatingHours = updatedHours)
        }
    }

    fun toggleShopAvailability(isOpen: Boolean) {
        _sellerProfile.update {
            it.copy(isShopOpen = isOpen)
        }
    }
}
