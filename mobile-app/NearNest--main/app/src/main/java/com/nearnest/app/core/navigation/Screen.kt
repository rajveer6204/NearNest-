package com.nearnest.app.core.navigation

sealed class Screen(val route: String) {
    object Splash : Screen("splash")
    object Welcome : Screen("welcome")
    object RoleSelection : Screen("role_selection")

    object Login : Screen("login/{role}") {
        fun createRoute(role: String) = "login/$role"
    }

    object CustomerRegistration : Screen("customer_registration")
    object SellerRegistration : Screen("seller_registration")

    object RegistrationPlaceholder : Screen("registration/{role}") {
        fun createRoute(role: String) = "registration/$role"
    }

    object CustomerHome : Screen("customer_home")
    object CustomerSearch : Screen("customer_search")
    object NearbyShops : Screen("nearby_shops")

    object ShopDetails : Screen("shop_details/{shopId}") {
        fun createRoute(shopId: String) = "shop_details/$shopId"
    }

    object ProductDetails : Screen("product_details/{productId}") {
        fun createRoute(productId: String) = "product_details/$productId"
    }

    object Cart : Screen("cart")
    object Checkout : Screen("checkout")
    object CheckoutPlaceholder : Screen("checkout_placeholder")

    object CustomerOrders : Screen("customer_orders")
    object CustomerProfile : Screen("customer_profile")

    object SellerDashboard : Screen("seller_dashboard")
    object SellerProducts : Screen("seller_products")
    object AddEditProduct : Screen("add_edit_product?productId={productId}") {
        fun createRoute(productId: String? = null) =
            if (productId != null) "add_edit_product?productId=$productId" else "add_edit_product"
    }

    object SellerPersonalInfo : Screen("seller_personal_info")
    object ShopInfo : Screen("shop_info")
    object ShopAddress : Screen("shop_address")
    object ShopTimings : Screen("shop_timings")
    object ApprovalStatus : Screen("approval_status")

    object AdminLogin : Screen("admin_login")
    object AdminDashboard : Screen("admin_dashboard")
}
