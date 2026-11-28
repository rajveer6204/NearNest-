package com.nearnest.app.core.navigation

import androidx.compose.runtime.Composable
import androidx.navigation.NavBackStackEntry
import androidx.navigation.NavHostController
import androidx.navigation.NavType
import androidx.navigation.compose.NavHost
import androidx.navigation.compose.composable
import androidx.navigation.navArgument
import com.google.firebase.auth.FirebaseAuth
import com.nearnest.app.features.admin.AdminDashboardScreen
import com.nearnest.app.features.admin.AdminLoginScreen
import com.nearnest.app.features.authentication.CustomerRegistrationScreen
import com.nearnest.app.features.authentication.LoginScreen
import com.nearnest.app.features.authentication.RegistrationPlaceholderScreen
import com.nearnest.app.features.authentication.SellerRegistrationScreen
import com.nearnest.app.features.customer.cart.CartScreen
import com.nearnest.app.features.customer.checkout.CheckoutPlaceholderScreen
import com.nearnest.app.features.customer.checkout.CheckoutScreen
import com.nearnest.app.features.customer.home.CustomerHomeScreen
import com.nearnest.app.features.customer.nearby_shops.NearbyShopsScreen
import com.nearnest.app.features.customer.orders.CustomerOrdersScreen
import com.nearnest.app.features.customer.product_details.ProductDetailsScreen
import com.nearnest.app.features.customer.profile.CustomerProfileScreen
import com.nearnest.app.features.customer.search.CustomerSearchScreen
import com.nearnest.app.features.customer.shop_details.ShopDetailsScreen
import com.nearnest.app.features.role_selection.RoleSelectionScreen
import com.nearnest.app.features.seller.dashboard.SellerDashboardScreen
import com.nearnest.app.features.seller.products.AddEditProductScreen
import com.nearnest.app.features.seller.products.SellerProductsScreen
import com.nearnest.app.features.seller.profile.ApprovalStatusScreen
import com.nearnest.app.features.seller.profile.SellerPersonalInformationScreen
import com.nearnest.app.features.seller.profile.ShopAddressScreen
import com.nearnest.app.features.seller.profile.ShopInformationScreen
import com.nearnest.app.features.seller.profile.ShopTimingsScreen
import com.nearnest.app.features.splash.SplashScreen
import com.nearnest.app.features.splash.WelcomeScreen

@Composable
fun NearNestNavGraph(
    navController: NavHostController,
    startDestination: String = Screen.Splash.route
) {
    NavHost(
        navController = navController,
        startDestination = startDestination
    ) {
        composable(Screen.Splash.route) {
            SplashScreen(
                onSplashFinished = {
                    navController.navigate(Screen.RoleSelection.route) {
                        popUpTo(Screen.Splash.route) { inclusive = true }
                    }
                }
            )
        }
        composable(Screen.Welcome.route) {
            WelcomeScreen(
                onGetStartedClick = {
                    navController.navigate(Screen.RoleSelection.route)
                }
            )
        }
        composable(Screen.RoleSelection.route) {
            RoleSelectionScreen(
                onCustomerSelected = {
                    navController.navigate(Screen.Login.createRoute("CUSTOMER"))
                },
                onSellerSelected = {
                    navController.navigate(Screen.Login.createRoute("SELLER"))
                },
                onAdminSelected = {
                    navController.navigate(Screen.AdminLogin.route)
                }
            )
        }
        composable(
            route = Screen.Login.route,
            arguments = listOf(navArgument("role") { type = NavType.StringType })
        ) { backStackEntry: NavBackStackEntry ->
            val role = backStackEntry.arguments?.getString("role") ?: "CUSTOMER"
            LoginScreen(
                role = role,
                onBackClick = { navController.popBackStack() },
                onSignUpClick = {
                    if (role.equals("CUSTOMER", ignoreCase = true)) {
                        navController.navigate(Screen.CustomerRegistration.route)
                    } else {
                        navController.navigate(Screen.SellerRegistration.route)
                    }
                },
                onLoginSuccess = {
                    if (role.equals("SELLER", ignoreCase = true)) {
                        navController.navigate(Screen.SellerDashboard.route) {
                            popUpTo(Screen.RoleSelection.route) { inclusive = true }
                        }
                    } else {
                        navController.navigate(Screen.CustomerHome.route) {
                            popUpTo(Screen.RoleSelection.route) { inclusive = true }
                        }
                    }
                }
            )
        }
        composable(Screen.CustomerRegistration.route) {
            CustomerRegistrationScreen(
                onBackClick = { navController.popBackStack() },
                onLoginClick = { navController.popBackStack() },
                onRegistrationSuccess = {
                    // Stay on screen to display success message
                }
            )
        }
        composable(Screen.SellerRegistration.route) {
            SellerRegistrationScreen(
                onBackClick = { navController.popBackStack() },
                onLoginClick = { navController.popBackStack() },
                onRegistrationSuccess = {
                    // Stay on screen to display success message
                }
            )
        }
        composable(
            route = Screen.RegistrationPlaceholder.route,
            arguments = listOf(navArgument("role") { type = NavType.StringType })
        ) { backStackEntry: NavBackStackEntry ->
            val role = backStackEntry.arguments?.getString("role") ?: "CUSTOMER"
            RegistrationPlaceholderScreen(
                role = role,
                onBackClick = { navController.popBackStack() }
            )
        }
        composable(Screen.CustomerHome.route) {
            CustomerHomeScreen(
                onNavigateToNearbyShops = {
                    navController.navigate(Screen.NearbyShops.route)
                },
                onNavigateToSearch = {
                    navController.navigate(Screen.CustomerSearch.route)
                },
                onNavigateToShopDetails = { shopId ->
                    navController.navigate(Screen.ShopDetails.createRoute(shopId))
                },
                onNavigateToCart = {
                    navController.navigate(Screen.Cart.route)
                },
                onLogoutClick = {
                    FirebaseAuth.getInstance().signOut()
                    navController.navigate(Screen.RoleSelection.route) {
                        popUpTo(Screen.CustomerHome.route) { inclusive = true }
                    }
                }
            )
        }
        composable(Screen.CustomerSearch.route) {
            CustomerSearchScreen(
                onBackClick = { navController.popBackStack() },
                onNavigateToHome = {
                    navController.popBackStack(Screen.CustomerHome.route, false)
                }
            )
        }
        composable(Screen.NearbyShops.route) {
            NearbyShopsScreen(
                onBackClick = { navController.popBackStack() },
                onShopClick = { shopId ->
                    navController.navigate(Screen.ShopDetails.createRoute(shopId))
                }
            )
        }
        composable(
            route = Screen.ShopDetails.route,
            arguments = listOf(navArgument("shopId") { type = NavType.StringType })
        ) { backStackEntry: NavBackStackEntry ->
            val shopId = backStackEntry.arguments?.getString("shopId") ?: "s1"
            ShopDetailsScreen(
                shopId = shopId,
                onBackClick = { navController.popBackStack() },
                onProductClick = { productId ->
                    navController.navigate(Screen.ProductDetails.createRoute(productId))
                }
            )
        }
        composable(
            route = Screen.ProductDetails.route,
            arguments = listOf(navArgument("productId") { type = NavType.StringType })
        ) { backStackEntry: NavBackStackEntry ->
            val productId = backStackEntry.arguments?.getString("productId") ?: "p1"
            ProductDetailsScreen(
                productId = productId,
                onBackClick = { navController.popBackStack() },
                onShopClick = { shopId ->
                    navController.navigate(Screen.ShopDetails.createRoute(shopId))
                }
            )
        }
        composable(Screen.Cart.route) {
            CartScreen(
                onBackClick = { navController.popBackStack() },
                onExploreShopsClick = {
                    navController.navigate(Screen.NearbyShops.route)
                },
                onCheckoutClick = {
                    navController.navigate(Screen.Checkout.route)
                }
            )
        }
        composable(Screen.Checkout.route) {
            CheckoutScreen(
                onBackClick = { navController.popBackStack() },
                onExploreShopsClick = {
                    navController.navigate(Screen.NearbyShops.route)
                }
            )
        }
        composable(Screen.CustomerOrders.route) {
            CustomerOrdersScreen(
                onBackClick = { navController.popBackStack() }
            )
        }
        composable(Screen.CustomerProfile.route) {
            CustomerProfileScreen(
                onBackClick = { navController.popBackStack() },
                onNavigateToOrders = {
                    navController.navigate(Screen.CustomerOrders.route)
                },
                onLogoutClick = {
                    FirebaseAuth.getInstance().signOut()
                    navController.navigate(Screen.RoleSelection.route) {
                        popUpTo(Screen.CustomerHome.route) { inclusive = true }
                    }
                }
            )
        }
        composable(Screen.CheckoutPlaceholder.route) {
            CheckoutPlaceholderScreen(
                onBackClick = { navController.popBackStack() }
            )
        }
        composable(Screen.SellerDashboard.route) {
            SellerDashboardScreen(
                onNavigateToAddEditProduct = { productId ->
                    navController.navigate(Screen.AddEditProduct.createRoute(productId))
                },
                onNavigateToPersonalInfo = {
                    navController.navigate(Screen.SellerPersonalInfo.route)
                },
                onNavigateToShopInfo = {
                    navController.navigate(Screen.ShopInfo.route)
                },
                onNavigateToShopAddress = {
                    navController.navigate(Screen.ShopAddress.route)
                },
                onNavigateToShopTimings = {
                    navController.navigate(Screen.ShopTimings.route)
                },
                onNavigateToApprovalStatus = {
                    navController.navigate(Screen.ApprovalStatus.route)
                },
                onLogoutClick = {
                    FirebaseAuth.getInstance().signOut()
                    navController.navigate(Screen.RoleSelection.route) {
                        popUpTo(Screen.SellerDashboard.route) { inclusive = true }
                    }
                }
            )
        }
        composable(Screen.SellerProducts.route) {
            SellerProductsScreen(
                onBackClick = { navController.popBackStack() },
                onAddProductClick = {
                    navController.navigate(Screen.AddEditProduct.createRoute())
                },
                onEditProductClick = { productId ->
                    navController.navigate(Screen.AddEditProduct.createRoute(productId))
                }
            )
        }
        composable(
            route = Screen.AddEditProduct.route,
            arguments = listOf(navArgument("productId") {
                type = NavType.StringType
                nullable = true
                defaultValue = null
            })
        ) { backStackEntry: NavBackStackEntry ->
            val productId = backStackEntry.arguments?.getString("productId")
            AddEditProductScreen(
                productId = productId,
                onBackClick = { navController.popBackStack() },
                onProductSaved = { navController.popBackStack() }
            )
        }
        composable(Screen.SellerPersonalInfo.route) {
            SellerPersonalInformationScreen(
                onBackClick = { navController.popBackStack() },
                onSavedSuccess = { navController.popBackStack() }
            )
        }
        composable(Screen.ShopInfo.route) {
            ShopInformationScreen(
                onBackClick = { navController.popBackStack() },
                onSavedSuccess = { navController.popBackStack() }
            )
        }
        composable(Screen.ShopAddress.route) {
            ShopAddressScreen(
                onBackClick = { navController.popBackStack() },
                onSavedSuccess = { navController.popBackStack() }
            )
        }
        composable(Screen.ShopTimings.route) {
            ShopTimingsScreen(
                onBackClick = { navController.popBackStack() },
                onSavedSuccess = { navController.popBackStack() }
            )
        }
        composable(Screen.ApprovalStatus.route) {
            ApprovalStatusScreen(
                onBackClick = { navController.popBackStack() }
            )
        }
        composable(Screen.AdminLogin.route) {
            AdminLoginScreen(
                onBackClick = { navController.popBackStack() },
                onAdminLoginSuccess = {
                    navController.navigate(Screen.AdminDashboard.route) {
                        popUpTo(Screen.AdminLogin.route) { inclusive = true }
                    }
                }
            )
        }
        composable(Screen.AdminDashboard.route) {
            AdminDashboardScreen(
                onAdminLogoutClick = {
                    navController.navigate(Screen.AdminLogin.route) {
                        popUpTo(Screen.AdminDashboard.route) { inclusive = true }
                    }
                }
            )
        }
    }
}
