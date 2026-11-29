package com.nearnest.app.features.seller.profile

import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.update
import kotlinx.coroutines.launch

class SellerProfileViewModel : ViewModel() {

    private val _uiState = MutableStateFlow(SellerProfileUiState())
    val uiState: StateFlow<SellerProfileUiState> = _uiState.asStateFlow()

    init {
        viewModelScope.launch {
            SellerProfileRepository.sellerProfile.collect { updatedProfile ->
                _uiState.update { it.copy(profile = updatedProfile) }
            }
        }
    }

    fun toggleShopAvailability(isOpen: Boolean) {
        SellerProfileRepository.toggleShopAvailability(isOpen)
        val message = if (isOpen) {
            "Your shop is now OPEN and visible to nearby customers!"
        } else {
            "Your shop is now CLOSED. Customers will not see your store in nearby listings."
        }
        _uiState.update { it.copy(snackbarMessage = message) }
    }

    fun openLogoutDialog() {
        _uiState.update { it.copy(isLogoutDialogVisible = true) }
    }

    fun dismissLogoutDialog() {
        _uiState.update { it.copy(isLogoutDialogVisible = false) }
    }

    fun openLocationPickerModal() {
        _uiState.update { it.copy(isLocationPickerModalVisible = true) }
    }

    fun dismissLocationPickerModal() {
        _uiState.update { it.copy(isLocationPickerModalVisible = false) }
    }

    fun onSettingsOptionClicked(title: String) {
        _uiState.update {
            it.copy(snackbarMessage = "'$title' management will be connected in a future phase.")
        }
    }

    fun clearSnackbarMessage() {
        _uiState.update { it.copy(snackbarMessage = null) }
    }
}
