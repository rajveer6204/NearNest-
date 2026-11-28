package com.nearnest.app.features.admin

enum class SellerApplicationStatus(val label: String) {
    ALL("All"),
    PENDING("Pending"),
    APPROVED("Approved"),
    REJECTED("Rejected")
}

data class SellerApplicationModel(
    val id: String,
    val applicantName: String,
    val shopName: String,
    val category: String,
    val phone: String,
    val email: String,
    val address: String,
    val description: String,
    val applicationDate: String,
    val status: SellerApplicationStatus,
    val mockApprovalId: String? = null,
    val rejectionReason: String? = null
)

enum class UserAccountStatus(val label: String) {
    ACTIVE("Active"),
    SUSPENDED("Suspended")
}

data class AdminUserModel(
    val id: String,
    val name: String,
    val email: String,
    val phone: String,
    val userType: String,
    val registrationDate: String,
    val status: UserAccountStatus = UserAccountStatus.ACTIVE,
    val shopName: String? = null
)

data class AdminShopModel(
    val id: String,
    val name: String,
    val sellerName: String,
    val category: String,
    val address: String,
    val isOpen: Boolean = true,
    val approvalStatus: SellerApplicationStatus = SellerApplicationStatus.APPROVED,
    val productCount: Int = 12
)

data class AdminOrderModel(
    val orderId: String,
    val customerName: String,
    val shopName: String,
    val sellerName: String,
    val itemsCount: Int,
    val totalAmountRupees: Int,
    val paymentMethod: String,
    val status: String,
    val orderDate: String
) {
    val totalFormatted: String
        get() = "₹$totalAmountRupees"
}
