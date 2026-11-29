package com.nearnest.app.features.notifications

data class NotificationItemModel(
    val id: String,
    val title: String,
    val body: String,
    val timeAgo: String,
    val type: String, // "CUSTOMER_ORDER", "SELLER_ORDER", "SYSTEM"
    val isRead: Boolean = false
)

data class NotificationsUiState(
    val fcmToken: String? = null,
    val isTokenLoading: Boolean = false,
    val isPermissionGranted: Boolean = false,
    val notificationsList: List<NotificationItemModel> = emptyList(),
    val snackbarMessage: String? = null
)
