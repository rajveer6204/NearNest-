package com.nearnest.app.features.customer.nearby_shops

object NearbyShopsMockData {

    val categories = listOf(
        "All",
        "Grocery",
        "Fruits & Vegetables",
        "Dairy & Bakery",
        "Food & Beverages",
        "Stationery",
        "Hardware",
        "Household",
        "Electronics",
        "Clothing",
        "Beauty",
        "Pharmacy",
        "Others"
    )

    val mockShops = listOf(
        NearbyShopModel(
            id = "s1",
            name = "Fresh Mart",
            category = "Grocery",
            distanceKm = 1.2,
            rating = 4.5,
            isOpen = true,
            description = "Fresh daily essentials, packaged food & staples.",
            address = "Shop 4, Main Market, Sector 12",
            latitude = 28.6200,
            longitude = 77.2100,
            approvalStatus = "APPROVED"
        ),
        NearbyShopModel(
            id = "s2",
            name = "Green Basket",
            category = "Fruits & Vegetables",
            distanceKm = 2.1,
            rating = 4.3,
            isOpen = true,
            description = "Farm fresh organic fruits, leafy greens & veggies.",
            address = "12 Park Road, Green Park",
            latitude = 28.6300,
            longitude = 77.2200,
            approvalStatus = "APPROVED"
        ),
        NearbyShopModel(
            id = "s3",
            name = "Daily Needs Store",
            category = "Household",
            distanceKm = 0.8,
            rating = 4.2,
            isOpen = true,
            description = "Cleaning supplies, home care & general store.",
            address = "8/A Central Avenue",
            latitude = 28.6100,
            longitude = 77.2050,
            approvalStatus = "APPROVED"
        ),
        NearbyShopModel(
            id = "s4",
            name = "Corner Bakery",
            category = "Dairy & Bakery",
            distanceKm = 3.0,
            rating = 4.6,
            isOpen = true,
            description = "Freshly baked artisan bread, cakes, butter & milk.",
            address = "Shop 1, Baker Street",
            latitude = 28.6350,
            longitude = 77.2300,
            approvalStatus = "APPROVED"
        ),
        NearbyShopModel(
            id = "s5",
            name = "City Stationery",
            category = "Stationery",
            distanceKm = 1.8,
            rating = 4.4,
            isOpen = true,
            description = "Notebooks, pens, art supplies & office essentials.",
            address = "45 College Road",
            latitude = 28.6250,
            longitude = 77.2180,
            approvalStatus = "APPROVED"
        ),
        NearbyShopModel(
            id = "s6",
            name = "Quick Hardware",
            category = "Hardware",
            distanceKm = 2.5,
            rating = 4.1,
            isOpen = true,
            description = "Tools, electrical fittings & home repair hardware.",
            address = "101 Industrial Estate",
            latitude = 28.6280,
            longitude = 77.2250,
            approvalStatus = "APPROVED"
        ),
        NearbyShopModel(
            id = "s7",
            name = "Food Corner",
            category = "Food & Beverages",
            distanceKm = 1.6,
            rating = 4.2,
            isOpen = true,
            description = "Local snacks, hot tea, coffee & fresh meals.",
            address = "Shop 15, Food Plaza",
            latitude = 28.6180,
            longitude = 77.2150,
            approvalStatus = "APPROVED"
        ),
        NearbyShopModel(
            id = "s8",
            name = "Smart Electronics",
            category = "Electronics",
            distanceKm = 4.0,
            rating = 4.3,
            isOpen = true,
            description = "Mobile accessories, chargers, cables & small gadgets.",
            address = "77 Tech Mall, 2nd Floor",
            latitude = 28.6420,
            longitude = 77.2380,
            approvalStatus = "APPROVED"
        ),
        NearbyShopModel(
            id = "s9",
            name = "Style Shop",
            category = "Clothing",
            distanceKm = 3.7,
            rating = 4.1,
            isOpen = true,
            description = "Casual apparel, cotton wear & fashion items.",
            address = "Shop 22, Fashion Street",
            latitude = 28.6380,
            longitude = 77.2350,
            approvalStatus = "APPROVED"
        ),
        NearbyShopModel(
            id = "s10",
            name = "Care & Beauty",
            category = "Beauty",
            distanceKm = 2.9,
            rating = 4.5,
            isOpen = true,
            description = "Skincare products, cosmetics & personal grooming.",
            address = "14 Beauty Complex",
            latitude = 28.6320,
            longitude = 77.2280,
            approvalStatus = "APPROVED"
        ),
        NearbyShopModel(
            id = "s11",
            name = "Distant Supermarket",
            category = "Grocery",
            distanceKm = 28.5,
            rating = 4.8,
            isOpen = true,
            description = "Hypermarket store located outside 5 KM radius.",
            address = "Highway 44, Outskirts",
            latitude = 28.8500,
            longitude = 77.4000,
            approvalStatus = "APPROVED"
        )
    )
}
