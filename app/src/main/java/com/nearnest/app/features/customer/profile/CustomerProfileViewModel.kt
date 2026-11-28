package com.nearnest.app.features.customer.profile

import androidx.lifecycle.ViewModel
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.update

class CustomerProfileViewModel : ViewModel() {

    private val _uiState = MutableStateFlow(CustomerProfileUiState())
    val uiState: StateFlow<CustomerProfileUiState> = _uiState.asStateFlow()

    fun openEditProfileDialog() {
        _uiState.update { it.copy(isEditProfileDialogVisible = true) }
    }

    fun dismissEditProfileDialog() {
        _uiState.update { it.copy(isEditProfileDialogVisible = false) }
    }

    fun openLogoutDialog() {
        _uiState.update { it.copy(isLogoutDialogVisible = true) }
    }

    fun dismissLogoutDialog() {
        _uiState.update { it.copy(isLogoutDialogVisible = false) }
    }

    fun onOptionClicked(optionTitle: String) {
        _uiState.update {
            it.copy(snackbarMessage = "'$optionTitle' management will be enabled in a future phase.")
        }
    }

    fun clearSnackbarMessage() {
        _uiState.update { it.copy(snackbarMessage = null) }
    }
}
