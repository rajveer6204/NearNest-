package com.nearnest.app.features.customer.home

import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.BakeryDining
import androidx.compose.material.icons.filled.Build
import androidx.compose.material.icons.filled.Category
import androidx.compose.material.icons.filled.Checkroom
import androidx.compose.material.icons.filled.CleanHands
import androidx.compose.material.icons.filled.Devices
import androidx.compose.material.icons.filled.Eco
import androidx.compose.material.icons.filled.Face
import androidx.compose.material.icons.filled.LocalPharmacy
import androidx.compose.material.icons.filled.MenuBook
import androidx.compose.material.icons.filled.Restaurant
import androidx.compose.material.icons.filled.ShoppingCart

object CustomerMockData {

    val categories = listOf(
        CategoryItem("Grocery", Icons.Default.ShoppingCart),
        CategoryItem("Fruits & Veggies", Icons.Default.Eco),
        CategoryItem("Dairy & Bakery", Icons.Default.BakeryDining),
        CategoryItem("Food & Drinks", Icons.Default.Restaurant),
        CategoryItem("Stationery", Icons.Default.MenuBook),
        CategoryItem("Hardware", Icons.Default.Build),
        CategoryItem("Household", Icons.Default.CleanHands),
        CategoryItem("Electronics", Icons.Default.Devices),
        CategoryItem("Beauty & Care", Icons.Default.Face),
        CategoryItem("Clothing", Icons.Default.Checkroom),
        CategoryItem("Pharmacy", Icons.Default.LocalPharmacy),
        CategoryItem("Others", Icons.Default.Category)
    )

    val nearbyShops = listOf(
        ShopItem(
            id = "s1",
            name = "Fresh Mart",
            category = "Grocery & Essentials",
            distance = "1.2 km",
            rating = 4.5,
            isOpen = true,
            description = "Fresh daily essentials, rice, flour & packaged groceries."
        ),
        ShopItem(
            id = "s2",
            name = "Green Basket",
            category = "Fruits & Vegetables",
            distance = "2.1 km",
            rating = 4.3,
            isOpen = true,
            description = "Farm fresh organic fruits, leafy greens & veggies."
        ),
        ShopItem(
            id = "s3",
            name = "Daily Needs Store",
            category = "Household & General",
            distance = "0.8 km",
            rating = 4.2,
            isOpen = true,
            description = "Cleaning supplies, toiletries & general home care."
        ),
        ShopItem(
            id = "s4",
            name = "Corner Bakery",
            category = "Bakery & Dairy",
            distance = "3.0 km",
            rating = 4.6,
            isOpen = true,
            description = "Freshly baked artisan bread, cakes, butter & milk."
        )
    )

    val popularProducts = listOf(
        ProductItem(
            id = "p1",
            name = "Fresh Toned Milk (1L)",
            price = "₹60",
            shopName = "Fresh Mart",
            category = "Dairy"
        ),
        ProductItem(
            id = "p2",
            name = "Whole Wheat Bread",
            price = "₹45",
            shopName = "Corner Bakery",
            category = "Bakery"
        ),
        ProductItem(
            id = "p3",
            name = "Premium Basmati Rice (1kg)",
            price = "₹120",
            shopName = "Fresh Mart",
            category = "Grocery"
        ),
        ProductItem(
            id = "p4",
            name = "Farm Eggs (6 Pack)",
            price = "₹48",
            shopName = "Green Basket",
            category = "Dairy"
        ),
        ProductItem(
            id = "p5",
            name = "Butter Digestive Biscuits",
            price = "₹30",
            shopName = "Corner Bakery",
            category = "Bakery"
        ),
        ProductItem(
            id = "p6",
            name = "Organic Tomatoes (1kg)",
            price = "₹35",
            shopName = "Green Basket",
            category = "Vegetables"
        )
    )
}
