package com.nearnest.app.features.authentication

import android.util.Patterns
import androidx.lifecycle.ViewModel
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.update

class LoginViewModel : ViewModel() {

    private val _uiState = MutableStateFlow(AuthUiState())
    val uiState: StateFlow<AuthUiState> = _uiState.asStateFlow()

    fun onEmailChanged(email: String) {
        _uiState.update {
            it.copy(
                email = email,
                emailError = null,
                infoMessage = null
            )
        }
    }

    fun onPasswordChanged(password: String) {
        _uiState.update {
            it.copy(
                password = password,
                passwordError = null,
                infoMessage = null
            )
        }
    }

    fun togglePasswordVisibility() {
        _uiState.update {
            it.copy(isPasswordVisible = !it.isPasswordVisible)
        }
    }

    fun onForgotPasswordClicked() {
        _uiState.update {
            it.copy(infoMessage = "Password recovery will be available in a future update.")
        }
    }

    fun onGoogleLoginClicked() {
        _uiState.update {
            it.copy(infoMessage = "Google authentication will be implemented in a future phase.")
        }
    }

    fun clearInfoMessage() {
        _uiState.update {
            it.copy(infoMessage = null)
        }
    }

    fun onLoginClicked(role: String, onValidLogin: () -> Unit = {}) {
        val currentEmail = _uiState.value.email.trim()
        val currentPassword = _uiState.value.password.trim()

        var isValid = true
        var emailErr: String? = null
        var passwordErr: String? = null

        if (currentEmail.isEmpty()) {
            emailErr = "Email address is required"
            isValid = false
        } else if (!Patterns.EMAIL_ADDRESS.matcher(currentEmail).matches()) {
            emailErr = "Please enter a valid email address"
            isValid = false
        }

        if (currentPassword.isEmpty()) {
            passwordErr = "Password is required"
            isValid = false
        } else if (currentPassword.length < 6) {
            passwordErr = "Password must be at least 6 characters"
            isValid = false
        }

        if (!isValid) {
            _uiState.update {
                it.copy(
                    emailError = emailErr,
                    passwordError = passwordErr,
                    infoMessage = null
                )
            }
            return
        }

        val roleDisplay = if (role.equals("SELLER", ignoreCase = true)) "Seller" else "Customer"
        _uiState.update {
            it.copy(
                emailError = null,
                passwordError = null,
                infoMessage = "$roleDisplay Login successful! Real authentication will be integrated in a future phase."
            )
        }
        onValidLogin()
    }
}
