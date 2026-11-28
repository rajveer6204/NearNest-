package com.nearnest.app.features.seller.profile

enum class ApprovalStatus(val label: String) {
    PENDING("Pending Review"),
    APPROVED("Approved"),
    REJECTED("Rejected")
}

data class DayTiming(
    val dayName: String,
    val isEnabled: Boolean = true,
    val openTime: String = "09:00 AM",
    val closeTime: String = "10:00 PM"
)

data class SellerProfileModel(
    val fullName: String = "Rajveer Singh",
    val phone: String = "+91 98765 43210",
    val email: String = "rajveer.singh@example.com",
    val shopName: String = "NearNest Grocery Store",
    val shopCategory: String = "Grocery & Essentials",
    val shopDescription: String = "Your trusted neighborhood store for fresh groceries, daily essentials, and household products.",
    val shopPhone: String = "+91 98765 43210",
    val shopEmail: String = "store.nearnest@example.com",
    val shopNumber: String = "Shop No. 4",
    val buildingName: String = "Main Market Complex",
    val street: String = "Sector 12 Main Road",
    val locality: String = "Sector 12",
    val city: String = "New Delhi",
    val state: String = "Delhi",
    val pinCode: String = "110001",
    val isShopOpen: Boolean = true,
    val approvalStatus: ApprovalStatus = ApprovalStatus.APPROVED,
    val mockApprovalId: String = "NN-SELLER-98421",
    val approvalDate: String = "15 Jan 2024",
    val operatingHours: List<DayTiming> = listOf(
        DayTiming("Monday", true, "09:00 AM", "10:00 PM"),
        DayTiming("Tuesday", true, "09:00 AM", "10:00 PM"),
        DayTiming("Wednesday", true, "09:00 AM", "10:00 PM"),
        DayTiming("Thursday", true, "09:00 AM", "10:00 PM"),
        DayTiming("Friday", true, "09:00 AM", "10:00 PM"),
        DayTiming("Saturday", true, "09:00 AM", "10:00 PM"),
        DayTiming("Sunday", true, "09:00 AM", "09:00 PM")
    )
) {
    val fullAddressFormatted: String
        get() = "$shopNumber, $buildingName, $street, $locality, $city, $state - $pinCode"
}
