package com.nearnest.app.features.authentication

import android.util.Patterns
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

class LoginViewModel(
    private val authRepository: AuthRepository = FirebaseAuthRepository()
) : ViewModel() {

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
        val currentEmail = _uiState.value.email.trim()

        if (currentEmail.isEmpty()) {
            _uiState.update {
                it.copy(
                    emailError = "Please enter your email address to reset your password.",
                    infoMessage = null
                )
            }
            return
        }

        if (!Patterns.EMAIL_ADDRESS.matcher(currentEmail).matches()) {
            _uiState.update {
                it.copy(
                    emailError = "Please enter a valid email address.",
                    infoMessage = null
                )
            }
            return
        }

        if (_uiState.value.isLoading) return

        _uiState.update {
            it.copy(
                isLoading = true,
                emailError = null,
                passwordError = null,
                infoMessage = null
            )
        }

        viewModelScope.launch {
            val result = authRepository.sendPasswordResetEmail(currentEmail)
            if (result.isSuccess) {
                _uiState.update {
                    it.copy(
                        isLoading = false,
                        isResetEmailSent = true,
                        infoMessage = "Password reset email sent to $currentEmail. Please check your inbox."
                    )
                }
            } else {
                val errorMsg = mapFirebaseError(result.exceptionOrNull())
                _uiState.update {
                    it.copy(
                        isLoading = false,
                        infoMessage = errorMsg
                    )
                }
            }
        }
    }

    fun onGoogleSignInResult(idToken: String, onLoginSuccess: () -> Unit = {}) {
        if (_uiState.value.isLoading) return

        _uiState.update {
            it.copy(
                isLoading = true,
                emailError = null,
                passwordError = null,
                infoMessage = null
            )
        }

        viewModelScope.launch {
            val result = authRepository.loginWithGoogle(idToken)
            if (result.isSuccess) {
                _uiState.update {
                    it.copy(
                        isLoading = false,
                        isLoginSuccess = true,
                        infoMessage = "Google Sign-In successful!"
                    )
                }
                onLoginSuccess()
            } else {
                val errorMsg = mapFirebaseError(result.exceptionOrNull())
                _uiState.update {
                    it.copy(
                        isLoading = false,
                        infoMessage = errorMsg
                    )
                }
            }
        }
    }

    fun onGoogleSignInError(errorMessage: String) {
        _uiState.update {
            it.copy(
                isLoading = false,
                infoMessage = errorMessage
            )
        }
    }

    fun clearInfoMessage() {
        _uiState.update {
            it.copy(infoMessage = null)
        }
    }

    fun onLoginClicked(role: String, onValidLogin: () -> Unit = {}) {
        if (_uiState.value.isLoading) return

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

        _uiState.update {
            it.copy(
                isLoading = true,
                emailError = null,
                passwordError = null,
                infoMessage = null
            )
        }

        viewModelScope.launch {
            val result = authRepository.login(currentEmail, currentPassword)
            if (result.isSuccess) {
                _uiState.update {
                    it.copy(
                        isLoading = false,
                        isLoginSuccess = true,
                        infoMessage = "Login successful!"
                    )
                }
                onValidLogin()
            } else {
                val errorMsg = mapFirebaseError(result.exceptionOrNull())
                _uiState.update {
                    it.copy(
                        isLoading = false,
                        infoMessage = errorMsg
                    )
                }
            }
        }
    }

    fun logout() {
        authRepository.logout()
    }
}
