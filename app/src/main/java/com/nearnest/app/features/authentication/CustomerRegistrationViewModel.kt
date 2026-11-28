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

class CustomerRegistrationViewModel(
    private val authRepository: AuthRepository = FirebaseAuthRepository()
) : ViewModel() {

    private val _uiState = MutableStateFlow(CustomerRegistrationUiState())
    val uiState: StateFlow<CustomerRegistrationUiState> = _uiState.asStateFlow()

    fun onFullNameChanged(value: String) {
        _uiState.update { it.copy(fullName = value, fullNameError = null) }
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

    fun onUseMyLocationClicked() {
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
        var fullNameErr: String? = null
        var mobileErr: String? = null
        var emailErr: String? = null
        var passwordErr: String? = null
        var confirmPasswordErr: String? = null
        var houseNoErr: String? = null
        var streetErr: String? = null
        var cityErr: String? = null
        var stateErr: String? = null
        var pinCodeErr: String? = null

        if (state.fullName.trim().length < 2) {
            fullNameErr = "Please enter your full name"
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

        if (state.houseNo.trim().isEmpty()) {
            houseNoErr = "House/Flat number is required"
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
                    fullNameError = fullNameErr,
                    mobileNumberError = mobileErr,
                    emailError = emailErr,
                    passwordError = passwordErr,
                    confirmPasswordError = confirmPasswordErr,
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
                fullNameError = null,
                mobileNumberError = null,
                emailError = null,
                passwordError = null,
                confirmPasswordError = null,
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
                        snackbarMessage = "Registration successful! Welcome to NearNest."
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
