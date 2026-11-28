package com.nearnest.app.features.seller.dashboard

data class SellerOrderSummary(
    val orderId: String,
    val customerName: String,
    val itemsCount: Int,
    val totalAmountRupees: Int,
    val status: String,
    val timeAgo: String
) {
    val totalFormatted: String
        get() = "₹$totalAmountRupees"
}

data class DailySalesData(
    val dayLabel: String,
    val salesAmountRupees: Int
)

object SellerDashboardMockData {

    const val sellerName = "Rajveer Singh"
    const val shopName = "NearNest Grocery Store"
    const val shopCategory = "Grocery & Essentials"
    const val isApproved = true

    const val todaysOrdersCount = 18
    const val pendingOrdersCount = 6
    const val completedOrdersCount = 12
    const val totalRevenueRupees = 3450

    val weeklySales = listOf(
        DailySalesData("Mon", 1800),
        DailySalesData("Tue", 2400),
        DailySalesData("Wed", 2100),
        DailySalesData("Thu", 3100),
        DailySalesData("Fri", 2800),
        DailySalesData("Sat", 4200),
        DailySalesData("Sun", 3450)
    )

    val recentOrders = listOf(
        SellerOrderSummary("NN-84920", "Rahul Sharma", 3, 200, "Pending", "10 mins ago"),
        SellerOrderSummary("NN-84918", "Priya Verma", 2, 350, "Preparing", "25 mins ago"),
        SellerOrderSummary("NN-84915", "Amit Patel", 1, 120, "Ready", "1 hr ago"),
        SellerOrderSummary("NN-84910", "Sneha Gupta", 4, 480, "Delivered", "2 hrs ago")
    )
}
