package com.nearnest.app.features.admin

import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.update

object AdminRepository {

    private val initialApplications = listOf(
        SellerApplicationModel("app1", "Pooja Sharma", "Pooja Organic Mart", "Fruits & Vegetables", "+91 98765 11111", "pooja.organic@example.com", "Shop 12, Green Avenue, Sector 14, Delhi", "Fresh organic produce and farm greens.", "Today, 10:00 AM", SellerApplicationStatus.PENDING),
        SellerApplicationModel("app2", "Rakesh Kumar", "Quick Hardware", "Hardware & Tools", "+91 98765 22222", "quick.hardware@example.com", "Shop 5, Hardware Lane, Sector 12, Delhi", "Quality construction tools and hardware.", "Today, 11:30 AM", SellerApplicationStatus.PENDING),
        SellerApplicationModel("app3", "Suresh Gupta", "Fresh Valley Fruits", "Fruits & Vegetables", "+91 98765 33333", "fresh.valley@example.com", "Shop 8, Fruit Market, Sector 10, Delhi", "Fresh imported and seasonal fruits.", "Yesterday, 04:15 PM", SellerApplicationStatus.PENDING),
        SellerApplicationModel("app4", "Rajveer Singh", "NearNest Grocery Store", "Grocery & Essentials", "+91 98765 43210", "rajveer.singh@example.com", "Shop 4, Main Market, Sector 12, Delhi", "Your everyday grocery and household store.", "15 Jan 2024", SellerApplicationStatus.APPROVED, "NN-TEST-0001"),
        SellerApplicationModel("app5", "Meena Verma", "City Books & Stationery", "Stationery & Books", "+91 98765 55555", "city.books@example.com", "Shop 2, College Road, Sector 12, Delhi", "Books, office supplies, and school stationery.", "10 Jan 2024", SellerApplicationStatus.APPROVED, "NN-TEST-0002"),
        SellerApplicationModel("app6", "Anil Mehta", "Care Pharmacy", "Pharmacy", "+91 98765 66666", "care.pharmacy@example.com", "Shop 9, Hospital Road, Sector 12, Delhi", "Medicines, healthcare, and wellness products.", "08 Jan 2024", SellerApplicationStatus.APPROVED, "NN-TEST-0003"),
        SellerApplicationModel("app7", "Deepak Roy", "Tech Hub Electronics", "Electronics", "+91 98765 77777", "tech.hub@example.com", "Shop 15, Tech Plaza, Sector 12, Delhi", "Mobile accessories and gadgets.", "02 Jan 2024", SellerApplicationStatus.REJECTED, null, "Incomplete store business address."),
        SellerApplicationModel("app8", "Kiran Joshi", "Bakers Point", "Dairy & Bakery", "+91 98765 88888", "bakers.point@example.com", "Shop 1, Bakery Street, Sector 12, Delhi", "Fresh cakes, pastries, and dairy.", "20 Dec 2023", SellerApplicationStatus.APPROVED, "NN-TEST-0004")
    )

    private val initialUsers = listOf(
        AdminUserModel("u1", "Rahul Sharma", "rahul.sharma@example.com", "+91 98765 43210", "Customer", "12 Jan 2024"),
        AdminUserModel("u2", "Rajveer Singh", "rajveer.singh@example.com", "+91 98765 43210", "Seller", "15 Jan 2024", UserAccountStatus.ACTIVE, "NearNest Grocery Store"),
        AdminUserModel("u3", "Priya Verma", "priya.verma@example.com", "+91 98123 45678", "Customer", "18 Jan 2024"),
        AdminUserModel("u4", "Amit Patel", "amit.patel@example.com", "+91 97654 32109", "Customer", "20 Jan 2024"),
        AdminUserModel("u5", "Meena Verma", "city.books@example.com", "+91 98765 55555", "Seller", "10 Jan 2024", UserAccountStatus.ACTIVE, "City Books & Stationery"),
        AdminUserModel("u6", "Sneha Gupta", "sneha.gupta@example.com", "+91 99887 76655", "Customer", "22 Jan 2024"),
        AdminUserModel("u7", "Deepak Roy", "tech.hub@example.com", "+91 98765 77777", "Seller", "02 Jan 2024", UserAccountStatus.SUSPENDED, "Tech Hub Electronics"),
        AdminUserModel("u8", "Kavita Joshi", "kavita.joshi@example.com", "+91 95432 10987", "Customer", "25 Jan 2024")
    )

    private val initialShops = listOf(
        AdminShopModel("s1", "NearNest Grocery Store", "Rajveer Singh", "Grocery & Essentials", "Shop 4, Main Market, Sector 12", true, SellerApplicationStatus.APPROVED, 12),
        AdminShopModel("s2", "Green Basket", "Pooja Sharma", "Fruits & Vegetables", "Shop 12, Green Avenue, Sector 14", true, SellerApplicationStatus.PENDING, 10),
        AdminShopModel("s3", "Daily Needs Store", "Suresh Gupta", "Household & General", "8/A Central Avenue", true, SellerApplicationStatus.APPROVED, 8),
        AdminShopModel("s4", "Corner Bakery", "Kiran Joshi", "Bakery & Dairy", "Shop 1, Baker Street", true, SellerApplicationStatus.APPROVED, 15),
        AdminShopModel("s5", "City Books & Stationery", "Meena Verma", "Stationery & Books", "Shop 2, College Road", true, SellerApplicationStatus.APPROVED, 20),
        AdminShopModel("s6", "Tech Hub Electronics", "Deepak Roy", "Electronics", "Shop 15, Tech Plaza", false, SellerApplicationStatus.REJECTED, 5)
    )

    private val initialOrders = listOf(
        AdminOrderModel("NN-84920", "Rahul Sharma", "NearNest Grocery Store", "Rajveer Singh", 3, 200, "Cash on Delivery", "Preparing", "Today, 02:30 PM"),
        AdminOrderModel("NN-84918", "Priya Verma", "Green Basket", "Pooja Sharma", 2, 350, "UPI (GPay)", "Pending", "Today, 02:00 PM"),
        AdminOrderModel("NN-84915", "Amit Patel", "NearNest Grocery Store", "Rajveer Singh", 1, 120, "Cash on Delivery", "Accepted", "Today, 01:15 PM"),
        AdminOrderModel("NN-84912", "Sneha Gupta", "Corner Bakery", "Kiran Joshi", 3, 210, "UPI (PhonePe)", "Preparing", "Today, 12:30 PM"),
        AdminOrderModel("NN-84910", "Vikram Malhotra", "Daily Needs Store", "Suresh Gupta", 2, 180, "Cash on Delivery", "Ready", "Today, 11:00 AM"),
        AdminOrderModel("NN-84905", "Ananya Roy", "City Books & Stationery", "Meena Verma", 1, 150, "UPI (Paytm)", "Delivered", "Yesterday, 05:00 PM"),
        AdminOrderModel("NN-84898", "Rohan Mehta", "Corner Bakery", "Kiran Joshi", 2, 70, "Cash on Delivery", "Delivered", "Yesterday, 04:15 PM"),
        AdminOrderModel("NN-84880", "Kavita Joshi", "NearNest Grocery Store", "Rajveer Singh", 1, 110, "Cash on Delivery", "Cancelled", "Yesterday, 02:00 PM")
    )

    private val _applications = MutableStateFlow<List<SellerApplicationModel>>(initialApplications)
    val applications: StateFlow<List<SellerApplicationModel>> = _applications.asStateFlow()

    private val _users = MutableStateFlow<List<AdminUserModel>>(initialUsers)
    val users: StateFlow<List<AdminUserModel>> = _users.asStateFlow()

    private val _shops = MutableStateFlow<List<AdminShopModel>>(initialShops)
    val shops: StateFlow<List<AdminShopModel>> = _shops.asStateFlow()

    private val _orders = MutableStateFlow<List<AdminOrderModel>>(initialOrders)
    val orders: StateFlow<List<AdminOrderModel>> = _orders.asStateFlow()

    fun approveApplication(appId: String): String {
        val mockId = "NN-TEST-${(1000..9999).random()}"
        _applications.update { current ->
            current.map { app ->
                if (app.id == appId) {
                    app.copy(
                        status = SellerApplicationStatus.APPROVED,
                        mockApprovalId = mockId
                    )
                } else app
            }
        }
        return mockId
    }

    fun rejectApplication(appId: String, reason: String) {
        _applications.update { current ->
            current.map { app ->
                if (app.id == appId) {
                    app.copy(
                        status = SellerApplicationStatus.REJECTED,
                        rejectionReason = reason
                    )
                } else app
            }
        }
    }

    fun toggleUserStatus(userId: String) {
        _users.update { current ->
            current.map { user ->
                if (user.id == userId) {
                    val newStatus = if (user.status == UserAccountStatus.ACTIVE) UserAccountStatus.SUSPENDED else UserAccountStatus.ACTIVE
                    user.copy(status = newStatus)
                } else user
            }
        }
    }
}
