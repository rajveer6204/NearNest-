package com.nearnest.app.features.customer.product_details

object ProductDetailsMockData {

    val defaultProduct = ProductDetailInfo(
        id = "p1",
        name = "Fresh Toned Milk (1L)",
        category = "Dairy & Bakery",
        priceInRupees = 60,
        unitInfo = "1 Litre",
        isAvailable = true,
        description = "Fresh, pasteurized toned milk sourced daily from trusted local dairy farms. Rich in calcium and essential nutrients for your everyday health.",
        shopId = "s1",
        shopName = "Fresh Mart",
        shopCategory = "Grocery & General Store",
        shopRating = 4.5,
        shopDistance = "1.2 km away",
        isShopOpen = true
    )

    fun getProductById(productId: String): ProductDetailInfo {
        return when (productId) {
            "p2", "sp2" -> defaultProduct.copy(
                id = "p2",
                name = "Whole Wheat Bread",
                category = "Dairy & Bakery",
                priceInRupees = 40,
                unitInfo = "400g Pack",
                description = "Soft, freshly baked 100% whole wheat bread prepared daily without added chemical preservatives.",
                shopId = "s4",
                shopName = "Corner Bakery",
                shopCategory = "Bakery & Dairy",
                shopRating = 4.6,
                shopDistance = "3.0 km away"
            )
            "p3", "sp3" -> defaultProduct.copy(
                id = "p3",
                name = "Premium Basmati Rice (1kg)",
                category = "Grocery & General Store",
                priceInRupees = 80,
                unitInfo = "1 kg Pack",
                description = "Aromatic, long-grain premium Basmati rice aged to perfection for non-sticky, fluffier gourmet rice dishes.",
                shopId = "s1",
                shopName = "Fresh Mart",
                shopCategory = "Grocery & General Store",
                shopRating = 4.5,
                shopDistance = "1.2 km away"
            )
            "p4", "sp4" -> defaultProduct.copy(
                id = "p4",
                name = "Farm Fresh Eggs (6 Pack)",
                category = "Dairy & Bakery",
                priceInRupees = 90,
                unitInfo = "6 Eggs Carton",
                description = "Nutritious, high-protein farm eggs carefully inspected and packed daily for maximum freshness.",
                shopId = "s2",
                shopName = "Green Basket",
                shopCategory = "Fruits & Vegetables",
                shopRating = 4.3,
                shopDistance = "2.1 km away"
            )
            "p5", "sp5" -> defaultProduct.copy(
                id = "p5",
                name = "Butter Digestive Biscuits",
                category = "Dairy & Bakery",
                priceInRupees = 30,
                unitInfo = "200g Pack",
                description = "Crunchy, high-fiber digestive biscuits baked with wholesome wheat flour and creamery butter.",
                shopId = "s4",
                shopName = "Corner Bakery",
                shopCategory = "Bakery & Dairy",
                shopRating = 4.6,
                shopDistance = "3.0 km away"
            )
            "p6", "sp6" -> defaultProduct.copy(
                id = "p6",
                name = "Refined Cooking Oil (1L)",
                category = "Grocery & General Store",
                priceInRupees = 150,
                unitInfo = "1 Litre Pouch",
                description = "Pure, light, and healthy refined sunflower oil rich in Vitamin E, suitable for healthy everyday cooking.",
                shopId = "s1",
                shopName = "Fresh Mart",
                shopCategory = "Grocery & General Store",
                shopRating = 4.5,
                shopDistance = "1.2 km away"
            )
            "sp7" -> defaultProduct.copy(
                id = "sp7",
                name = "Pure Refined Sugar (1kg)",
                category = "Grocery & General Store",
                priceInRupees = 45,
                unitInfo = "1 kg Pack",
                description = "Sparkling white, sulfur-free refined sugar granules ideal for beverages, baking, and traditional sweets.",
                shopId = "s1",
                shopName = "Fresh Mart",
                shopCategory = "Grocery & General Store",
                shopRating = 4.5,
                shopDistance = "1.2 km away"
            )
            "sp8" -> defaultProduct.copy(
                id = "sp8",
                name = "Premium Black Tea (250g)",
                category = "Food & Beverages",
                priceInRupees = 110,
                unitInfo = "250g Pack",
                description = "Strong Assam tea leaves delivering rich color, refreshing aroma, and authentic energizing taste.",
                shopId = "s1",
                shopName = "Fresh Mart",
                shopCategory = "Grocery & General Store",
                shopRating = 4.5,
                shopDistance = "1.2 km away"
            )
            "sp9" -> defaultProduct.copy(
                id = "sp9",
                name = "Moisturizing Bath Soap",
                category = "Household & Care",
                priceInRupees = 35,
                unitInfo = "125g Bar",
                isAvailable = false,
                description = "Gentle bath soap infused with almond oil and natural glycerin for soft, hydrated, clean skin.",
                shopId = "s3",
                shopName = "Daily Needs Store",
                shopCategory = "Household & General",
                shopRating = 4.2,
                shopDistance = "0.8 km away"
            )
            "sp10" -> defaultProduct.copy(
                id = "sp10",
                name = "Herbal Shampoo (200ml)",
                category = "Beauty & Personal Care",
                priceInRupees = 180,
                unitInfo = "200ml Bottle",
                description = "Nourishing herbal hair cleanser enriched with Amla, Shikakai, and Bhringraj extracts for shiny hair.",
                shopId = "s10",
                shopName = "Care & Beauty",
                shopCategory = "Beauty & Personal Care",
                shopRating = 4.5,
                shopDistance = "2.9 km away"
            )
            else -> defaultProduct
        }
    }
}
