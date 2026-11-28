package com.nearnest.app.features.customer.shop_details

object ShopDetailsMockData {

    val sampleProducts = listOf(
        ShopProductModel("sp1", "Fresh Toned Milk (1L)", "Dairy", 60, true, "1 Litre"),
        ShopProductModel("sp2", "Whole Wheat Bread", "Bakery", 40, true, "400g"),
        ShopProductModel("sp3", "Premium Basmati Rice (1kg)", "Grocery", 80, true, "1 kg"),
        ShopProductModel("sp4", "Farm Fresh Eggs (6 Pack)", "Dairy", 90, true, "6 Eggs"),
        ShopProductModel("sp5", "Butter Digestive Biscuits", "Bakery", 30, true, "200g"),
        ShopProductModel("sp6", "Refined Cooking Oil (1L)", "Grocery", 150, true, "1 Litre"),
        ShopProductModel("sp7", "Pure Refined Sugar (1kg)", "Grocery", 45, true, "1 kg"),
        ShopProductModel("sp8", "Premium Black Tea (250g)", "Beverages", 110, true, "250g"),
        ShopProductModel("sp9", "Moisturizing Bath Soap", "Household", 35, false, "125g"),
        ShopProductModel("sp10", "Herbal Shampoo (200ml)", "Personal Care", 180, true, "200ml"),
        ShopProductModel("sp11", "Organic Tomatoes (1kg)", "Vegetables", 40, true, "1 kg"),
        ShopProductModel("sp12", "Purified Water Bottle (1L)", "Beverages", 25, true, "1 Litre")
    )

    val defaultShop = ShopDetailInfo(
        id = "s1",
        name = "Fresh Mart",
        category = "Grocery & General Store",
        rating = 4.5,
        reviewCount = 120,
        distance = "1.2 km",
        isOpen = true,
        description = "Your neighborhood store for everyday essentials, groceries, and household products.",
        address = "Shop 4, Main Market, Sector 12 • Near Your Neighborhood",
        operatingHours = "9:00 AM – 10:00 PM",
        products = sampleProducts
    )

    fun getShopById(shopId: String): ShopDetailInfo {
        return when (shopId) {
            "s2" -> defaultShop.copy(
                id = "s2",
                name = "Green Basket",
                category = "Fruits & Vegetables",
                rating = 4.3,
                reviewCount = 85,
                distance = "2.1 km",
                description = "Farm fresh organic fruits, leafy greens, and daily vegetables.",
                address = "12 Park Road, Green Park • Near Your Neighborhood"
            )
            "s3" -> defaultShop.copy(
                id = "s3",
                name = "Daily Needs Store",
                category = "Household & General",
                rating = 4.2,
                reviewCount = 64,
                distance = "0.8 km",
                description = "Cleaning supplies, toiletries, home care, and general merchandise.",
                address = "8/A Central Avenue • Near Your Neighborhood"
            )
            "s4" -> defaultShop.copy(
                id = "s4",
                name = "Corner Bakery",
                category = "Bakery & Dairy",
                rating = 4.6,
                reviewCount = 142,
                distance = "3.0 km",
                description = "Freshly baked artisan bread, pastries, cakes, butter, and milk.",
                address = "Shop 1, Baker Street • Near Your Neighborhood"
            )
            else -> defaultShop
        }
    }
}
