package com.nearnest.app.features.seller.dashboard

import androidx.lifecycle.ViewModel
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.update

class SellerDashboardViewModel : ViewModel() {

    private val _uiState = MutableStateFlow(SellerDashboardUiState())
    val uiState: StateFlow<SellerDashboardUiState> = _uiState.asStateFlow()

    fun onTabSelected(tabIndex: Int) {
        _uiState.update { it.copy(selectedTab = tabIndex) }
    }

    fun toggleShopStatus(isOpen: Boolean) {
        _uiState.update { state ->
            val message = if (isOpen) {
                "Your shop is now OPEN and visible to nearby customers!"
            } else {
                "Your shop is now CLOSED. Customers will not see your store in nearby listings."
            }
            state.copy(
                isShopOpen = isOpen,
                snackbarMessage = message
            )
        }
    }

    fun onQuickActionClicked(actionName: String) {
        _uiState.update {
            it.copy(snackbarMessage = "'$actionName' feature will be fully developed in subsequent phases.")
        }
    }

    fun onNotificationsClicked() {
        _uiState.update {
            it.copy(snackbarMessage = "Seller notifications will be connected in a future phase.")
        }
    }

    fun clearSnackbarMessage() {
        _uiState.update { it.copy(snackbarMessage = null) }
    }
}
