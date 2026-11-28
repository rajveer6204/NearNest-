package com.nearnest.app.features.authentication

data class AuthUiState(
    val email: String = "",
    val password: String = "",
    val isPasswordVisible: Boolean = false,
    val emailError: String? = null,
    val passwordError: String? = null,
    val infoMessage: String? = null,
    val isLoading: Boolean = false,
    val isLoginSuccess: Boolean = false,
    val isResetEmailSent: Boolean = false
)
