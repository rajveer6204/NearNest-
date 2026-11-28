package com.nearnest.app.features.authentication

data class SellerRegistrationUiState(
    // Section A — Owner Information
    val ownerName: String = "",
    val ownerNameError: String? = null,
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

    // Section B — Shop Information
    val shopName: String = "",
    val shopNameError: String? = null,
    val shopCategory: String = "",
    val shopCategoryError: String? = null,
    val isCategoryDropdownExpanded: Boolean = false,
    val shopDescription: String = "",
    val shopDescriptionError: String? = null,
    val shopContactNumber: String = "",
    val shopImageSelected: Boolean = false,

    // Section C — Shop Address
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
