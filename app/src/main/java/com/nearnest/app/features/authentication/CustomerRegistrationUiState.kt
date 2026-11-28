package com.nearnest.app.features.authentication

data class CustomerRegistrationUiState(
    val fullName: String = "",
    val fullNameError: String? = null,
    val mobileNumber: String = "",
    val mobileNumberError: String? = null,
    val email: String = "",
    val emailError: String? = null,
    val password: String = "",
    val passwordError: String? = null,
    val isPasswordVisible: Boolean = false,
    val confirmPassword: String = "",
    val confirmPasswordError: String? = null,
    val isConfirmPasswordVisible: Boolean = false,

    // Delivery Address
    val houseNo: String = "",
    val houseNoError: String? = null,
    val buildingName: String = "", // Optional
    val street: String = "",
    val streetError: String? = null,
    val city: String = "",
    val cityError: String? = null,
    val state: String = "",
    val stateError: String? = null,
    val pinCode: String = "",
    val pinCodeError: String? = null,

    val snackbarMessage: String? = null,
    val isLoading: Boolean = false,
    val isSuccess: Boolean = false
)
