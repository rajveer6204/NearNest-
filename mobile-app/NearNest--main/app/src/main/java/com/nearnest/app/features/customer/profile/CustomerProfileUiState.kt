package com.nearnest.app.features.customer.profile

data class CustomerProfileUiState(
    val fullName: String = "Rahul Sharma",
    val email: String = "rahul.sharma@example.com",
    val phone: String = "+91 98765 43210",
    val savedAddress: String = "Flat 302, Green Heights, Sector 12, Main Road, New Delhi, Delhi - 110001",
    val isEditProfileDialogVisible: Boolean = false,
    val isLogoutDialogVisible: Boolean = false,
    val snackbarMessage: String? = null
)
