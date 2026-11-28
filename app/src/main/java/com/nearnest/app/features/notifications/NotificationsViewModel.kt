package com.nearnest.app.features.notifications

import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import com.nearnest.app.data.repositories.FcmNotificationRepository
import com.nearnest.app.data.repositories.NotificationRepository
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.update
import kotlinx.coroutines.launch

class NotificationsViewModel(
    private val notificationRepository: NotificationRepository = FcmNotificationRepository()
) : ViewModel() {

    private val _uiState = MutableStateFlow(
        NotificationsUiState(
            notificationsList = listOf(
                NotificationItemModel(
                    id = "n1",
                    title = "Order Confirmed",
                    body = "Your order #NN-84920 has been accepted by Fresh Mart.",
                    timeAgo = "10 mins ago",
                    type = "CUSTOMER_ORDER",
                    isRead = false
                ),
                NotificationItemModel(
                    id = "n2",
                    title = "New Seller Order Received",
                    body = "New order #NN-84918 received for 2x Cooking Oil (1L).",
                    timeAgo = "25 mins ago",
                    type = "SELLER_ORDER",
                    isRead = false
                ),
                NotificationItemModel(
                    id = "n3",
                    title = "Order Out for Delivery",
                    body = "Order #NN-84912 is on its way to your address.",
                    timeAgo = "1 hr ago",
                    type = "CUSTOMER_ORDER",
                    isRead = true
                ),
                NotificationItemModel(
                    id = "n4",
                    title = "Seller Account Status",
                    body = "Your seller registration application is under review.",
                    timeAgo = "2 hrs ago",
                    type = "SYSTEM",
                    isRead = true
                )
            )
        )
    )
    val uiState: StateFlow<NotificationsUiState> = _uiState.asStateFlow()

    init {
        loadFcmToken()
    }

    fun loadFcmToken() {
        _uiState.update { it.copy(isTokenLoading = true) }
        viewModelScope.launch {
            val result = notificationRepository.getFcmToken()
            if (result.isSuccess) {
                val token = result.getOrNull()
                _uiState.update {
                    it.copy(
                        fcmToken = token,
                        isTokenLoading = false
                    )
                }
            } else {
                _uiState.update {
                    it.copy(
                        isTokenLoading = false,
                        snackbarMessage = "Could not retrieve FCM token. Ensure Google Play Services are available."
                    )
                }
            }
        }
    }

    fun onPermissionStatusChanged(isGranted: Boolean) {
        _uiState.update { it.copy(isPermissionGranted = isGranted) }
    }

    fun onTokenCopied() {
        _uiState.update {
            it.copy(snackbarMessage = "FCM Registration Token copied to clipboard!")
        }
    }

    fun clearSnackbarMessage() {
        _uiState.update { it.copy(snackbarMessage = null) }
    }
}
