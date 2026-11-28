package com.nearnest.app.features.seller.profile

data class SellerProfileUiState(
    val profile: SellerProfileModel = SellerProfileModel(),
    val isLogoutDialogVisible: Boolean = false,
    val isLocationPickerModalVisible: Boolean = false,
    val snackbarMessage: String? = null
)
