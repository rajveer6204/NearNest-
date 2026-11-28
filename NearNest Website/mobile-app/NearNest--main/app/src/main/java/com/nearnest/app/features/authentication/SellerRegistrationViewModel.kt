package com.nearnest.app.features.authentication

import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import com.nearnest.app.data.repositories.AuthRepository
import com.nearnest.app.data.repositories.FirebaseAuthRepository
import com.nearnest.app.data.repositories.mapFirebaseError
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.update
import kotlinx.coroutines.launch

class SellerRegistrationViewModel(
    private val authRepository: AuthRepository = FirebaseAuthRepository()
) : ViewModel() {

    private val _uiState = MutableStateFlow(SellerRegistrationUiState())
    val uiState: StateFlow<SellerRegistrationUiState> = _uiState.asStateFlow()

    val shopCategories = listOf(
        "Grocery & General Store",
        "Fruits & Vegetables",
        "Dairy & Bakery",
        "Food & Beverages",
        "Stationery & Books",
        "Electronics",
        "Hardware & Tools",
        "Clothing & Fashion",
        "Beauty & Personal Care",
        "Home & Kitchen",
        "Pharmacy",
        "Other"
    )

    // Owner info setters
    fun onOwnerNameChanged(value: String) {
        _uiState.update { it.copy(ownerName = value, ownerNameError = null) }
    }

    fun onMobileNumberChanged(value: String) {
        if (value.length <= 10 && value.all { it.isDigit() }) {
            _uiState.update { it.copy(mobileNumber = value, mobileNumberError = null) }
        }
    }

    fun onEmailChanged(value: String) {
        _uiState.update { it.copy(email = value, emailError = null) }
    }

    fun onPasswordChanged(value: String) {
        _uiState.update { it.copy(password = value, passwordError = null) }
    }

    fun togglePasswordVisibility() {
        _uiState.update { it.copy(isPasswordVisible = !it.isPasswordVisible) }
    }

    fun onConfirmPasswordChanged(value: String) {
        _uiState.update { it.copy(confirmPassword = value, confirmPasswordError = null) }
    }

    fun toggleConfirmPasswordVisibility() {
        _uiState.update { it.copy(isConfirmPasswordVisible = !it.isConfirmPasswordVisible) }
    }

    // Shop info setters
    fun onShopNameChanged(value: String) {
        _uiState.update { it.copy(shopName = value, shopNameError = null) }
    }

    fun onShopCategorySelected(category: String) {
        _uiState.update {
            it.copy(
                shopCategory = category,
                shopCategoryError = null,
                isCategoryDropdownExpanded = false
            )
        }
    }

    fun setCategoryDropdownExpanded(expanded: Boolean) {
        _uiState.update { it.copy(isCategoryDropdownExpanded = expanded) }
    }

    fun onShopDescriptionChanged(value: String) {
        _uiState.update { it.copy(shopDescription = value, shopDescriptionError = null) }
    }

    fun onShopContactNumberChanged(value: String) {
        if (value.length <= 10 && value.all { it.isDigit() }) {
            _uiState.update { it.copy(shopContactNumber = value) }
        }
    }

    fun onAddShopImageClicked() {
        _uiState.update {
            it.copy(
                shopImageSelected = true,
                snackbarMessage = "Image picker and upload will be integrated in a future phase."
            )
        }
    }

    // Address setters
    fun onHouseNoChanged(value: String) {
        _uiState.update { it.copy(houseNo = value, houseNoError = null) }
    }

    fun onBuildingNameChanged(value: String) {
        _uiState.update { it.copy(buildingName = value) }
    }

    fun onStreetChanged(value: String) {
        _uiState.update { it.copy(street = value, streetError = null) }
    }

    fun onCityChanged(value: String) {
        _uiState.update { it.copy(city = value, cityError = null) }
    }

    fun onStateChanged(value: String) {
        _uiState.update { it.copy(state = value, stateError = null) }
    }

    fun onPinCodeChanged(value: String) {
        if (value.length <= 6 && value.all { it.isDigit() }) {
            _uiState.update { it.copy(pinCode = value, pinCodeError = null) }
        }
    }

    fun onUseShopLocationClicked() {
        _uiState.update {
            it.copy(snackbarMessage = "Location auto-fill will be integrated in a future phase.")
        }
    }

    fun clearSnackbarMessage() {
        _uiState.update { it.copy(snackbarMessage = null) }
    }

    fun validateAndSubmit(onSuccess: () -> Unit) {
        if (_uiState.value.isLoading) return

        val state = _uiState.value

        var hasError = false
        var ownerNameErr: String? = null
        var mobileErr: String? = null
        var emailErr: String? = null
        var passwordErr: String? = null
        var confirmPasswordErr: String? = null

        var shopNameErr: String? = null
        var shopCategoryErr: String? = null
        var shopDescriptionErr: String? = null

        var houseNoErr: String? = null
        var streetErr: String? = null
        var cityErr: String? = null
        var stateErr: String? = null
        var pinCodeErr: String? = null

        // Owner validation
        if (state.ownerName.trim().length < 2) {
            ownerNameErr = "Please enter owner's full name"
            hasError = true
        }

        if (state.mobileNumber.trim().length != 10) {
            mobileErr = "Enter a valid 10-digit mobile number"
            hasError = true
        }

        val emailRegex = "^[A-Za-z0-9+_.-]+@[A-Za-z0-9.-]+$".toRegex()
        if (!state.email.trim().matches(emailRegex)) {
            emailErr = "Enter a valid email address"
            hasError = true
        }

        if (state.password.length < 6) {
            passwordErr = "Password must be at least 6 characters"
            hasError = true
        }

        if (state.confirmPassword != state.password) {
            confirmPasswordErr = "Passwords do not match"
            hasError = true
        }

        // Shop validation
        if (state.shopName.trim().isEmpty()) {
            shopNameErr = "Shop name is required"
            hasError = true
        }

        if (state.shopCategory.isEmpty()) {
            shopCategoryErr = "Please select a shop category"
            hasError = true
        }

        if (state.shopDescription.trim().isEmpty()) {
            shopDescriptionErr = "Shop description is required"
            hasError = true
        }

        // Address validation
        if (state.houseNo.trim().isEmpty()) {
            houseNoErr = "House/Shop number is required"
            hasError = true
        }

        if (state.street.trim().isEmpty()) {
            streetErr = "Street/Locality is required"
            hasError = true
        }

        if (state.city.trim().isEmpty()) {
            cityErr = "City is required"
            hasError = true
        }

        if (state.state.trim().isEmpty()) {
            stateErr = "State is required"
            hasError = true
        }

        if (state.pinCode.trim().length != 6) {
            pinCodeErr = "Enter a valid 6-digit PIN code"
            hasError = true
        }

        if (hasError) {
            _uiState.update {
                it.copy(
                    ownerNameError = ownerNameErr,
                    mobileNumberError = mobileErr,
                    emailError = emailErr,
                    passwordError = passwordErr,
                    confirmPasswordError = confirmPasswordErr,
                    shopNameError = shopNameErr,
                    shopCategoryError = shopCategoryErr,
                    shopDescriptionError = shopDescriptionErr,
                    houseNoError = houseNoErr,
                    streetError = streetErr,
                    cityError = cityErr,
                    stateError = stateErr,
                    pinCodeError = pinCodeErr,
                    snackbarMessage = "Please fix the errors above."
                )
            }
            return
        }

        _uiState.update {
            it.copy(
                isLoading = true,
                ownerNameError = null,
                mobileNumberError = null,
                emailError = null,
                passwordError = null,
                confirmPasswordError = null,
                shopNameError = null,
                shopCategoryError = null,
                shopDescriptionError = null,
                houseNoError = null,
                streetError = null,
                cityError = null,
                stateError = null,
                pinCodeError = null,
                snackbarMessage = null
            )
        }

        viewModelScope.launch {
            val result = authRepository.register(state.email, state.password)
            if (result.isSuccess) {
                _uiState.update {
                    it.copy(
                        isLoading = false,
                        isSuccess = true,
                        snackbarMessage = "Seller account created! Please login."
                    )
                }
                onSuccess()
            } else {
                val errorMsg = mapFirebaseError(result.exceptionOrNull())
                _uiState.update {
                    it.copy(
                        isLoading = false,
                        snackbarMessage = errorMsg
                    )
                }
            }
        }
    }
}
