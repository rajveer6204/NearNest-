package com.nearnest.app.features.customer.search

import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.BakeryDining
import androidx.compose.material.icons.filled.Build
import androidx.compose.material.icons.filled.Category
import androidx.compose.material.icons.filled.Checkroom
import androidx.compose.material.icons.filled.CleanHands
import androidx.compose.material.icons.filled.Devices
import androidx.compose.material.icons.filled.Eco
import androidx.compose.material.icons.filled.Face
import androidx.compose.material.icons.filled.Home
import androidx.compose.material.icons.filled.LocalPharmacy
import androidx.compose.material.icons.filled.MenuBook
import androidx.compose.material.icons.filled.Restaurant
import androidx.compose.material.icons.filled.ShoppingCart

object CustomerSearchMockData {

    val popularSearches = listOf(
        "Milk",
        "Bread",
        "Rice",
        "Eggs",
        "Fruits",
        "Vegetables",
        "Notebook",
        "Biscuits"
    )

    val categories = listOf(
        CategoryGridItem("Grocery & General Store", Icons.Default.ShoppingCart),
        CategoryGridItem("Fruits & Vegetables", Icons.Default.Eco),
        CategoryGridItem("Dairy & Bakery", Icons.Default.BakeryDining),
        CategoryGridItem("Food & Beverages", Icons.Default.Restaurant),
        CategoryGridItem("Stationery & Books", Icons.Default.MenuBook),
        CategoryGridItem("Hardware & Tools", Icons.Default.Build),
        CategoryGridItem("Electronics", Icons.Default.Devices),
        CategoryGridItem("Clothing & Fashion", Icons.Default.Checkroom),
        CategoryGridItem("Beauty & Personal Care", Icons.Default.Face),
        CategoryGridItem("Home & Kitchen", Icons.Default.Home),
        CategoryGridItem("Pharmacy", Icons.Default.LocalPharmacy),
        CategoryGridItem("Others", Icons.Default.Category)
    )

    val products = listOf(
        CustomerSearchProductModel("p1", "Fresh Milk (1L)", "Dairy & Bakery", "Fresh Mart", 60),
        CustomerSearchProductModel("p2", "Whole Wheat Bread", "Dairy & Bakery", "Corner Bakery", 40),
        CustomerSearchProductModel("p3", "Basmati Rice (1kg)", "Grocery & General Store", "Fresh Mart", 80),
        CustomerSearchProductModel("p4", "Farm Fresh Eggs (6 Pack)", "Dairy & Bakery", "Green Basket", 90),
        CustomerSearchProductModel("p5", "Butter Digestive Biscuits", "Dairy & Bakery", "Corner Bakery", 30),
        CustomerSearchProductModel("p6", "Organic Tomatoes (1kg)", "Fruits & Vegetables", "Green Basket", 40),
        CustomerSearchProductModel("p7", "Classmate Ruled Notebook", "Stationery & Books", "City Stationery", 50),
        CustomerSearchProductModel("p8", "Gel Ink Pen Set", "Stationery & Books", "City Stationery", 10),
        CustomerSearchProductModel("p9", "Refined Sunflower Oil (1L)", "Grocery & General Store", "Fresh Mart", 150),
        CustomerSearchProductModel("p10", "Moisturizing Bath Soap", "Beauty & Personal Care", "Care & Beauty", 35),
        CustomerSearchProductModel("p11", "Stainless Water Bottle", "Home & Kitchen", "Daily Needs Store", 25),
        CustomerSearchProductModel("p12", "Adjustable Wrench", "Hardware & Tools", "Quick Hardware", 120)
    )
}
