package com.nearnest.app.features.seller.dashboard

data class SellerDashboardUiState(
    val sellerName: String = SellerDashboardMockData.sellerName,
    val shopName: String = SellerDashboardMockData.shopName,
    val shopCategory: String = SellerDashboardMockData.shopCategory,
    val isShopOpen: Boolean = true,
    val isApproved: Boolean = SellerDashboardMockData.isApproved,
    val todaysOrdersCount: Int = SellerDashboardMockData.todaysOrdersCount,
    val pendingOrdersCount: Int = SellerDashboardMockData.pendingOrdersCount,
    val completedOrdersCount: Int = SellerDashboardMockData.completedOrdersCount,
    val totalRevenueRupees: Int = SellerDashboardMockData.totalRevenueRupees,
    val weeklySales: List<DailySalesData> = SellerDashboardMockData.weeklySales,
    val recentOrders: List<SellerOrderSummary> = SellerDashboardMockData.recentOrders,
    val selectedTab: Int = 0,
    val snackbarMessage: String? = null
) {
    val totalRevenueFormatted: String
        get() = "₹$totalRevenueRupees"
}
