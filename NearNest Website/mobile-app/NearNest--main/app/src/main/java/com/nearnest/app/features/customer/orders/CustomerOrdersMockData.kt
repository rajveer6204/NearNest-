package com.nearnest.app.features.customer.orders

object CustomerOrdersMockData {

    val sampleOrders = listOf(
        CustomerOrderModel(
            orderId = "NN-84920",
            shopId = "s1",
            shopName = "Fresh Mart",
            orderDate = "Today, 02:30 PM",
            status = OrderStatus.PREPARING,
            totalAmountRupees = 200,
            items = listOf(
                OrderItemModel("sp1", "Fresh Toned Milk (1L)", 2, 60, "1 Litre"),
                OrderItemModel("sp3", "Premium Basmati Rice (1kg)", 1, 80, "1 kg")
            )
        ),
        CustomerOrderModel(
            orderId = "NN-84815",
            shopId = "s4",
            shopName = "Corner Bakery",
            orderDate = "Yesterday, 05:15 PM",
            status = OrderStatus.DELIVERED,
            totalAmountRupees = 70,
            items = listOf(
                OrderItemModel("sp2", "Whole Wheat Bread", 1, 40, "400g"),
                OrderItemModel("sp5", "Butter Digestive Biscuits", 1, 30, "200g")
            )
        ),
        CustomerOrderModel(
            orderId = "NN-84702",
            shopId = "s2",
            shopName = "Green Basket",
            orderDate = "22 Oct 2024",
            status = OrderStatus.DELIVERED,
            totalAmountRupees = 130,
            items = listOf(
                OrderItemModel("sp4", "Farm Fresh Eggs (6 Pack)", 1, 90, "6 Eggs"),
                OrderItemModel("sp11", "Organic Tomatoes (1kg)", 1, 40, "1 kg")
            )
        ),
        CustomerOrderModel(
            orderId = "NN-84610",
            shopId = "s3",
            shopName = "Daily Needs Store",
            orderDate = "20 Oct 2024",
            status = OrderStatus.CONFIRMED,
            totalAmountRupees = 60,
            items = listOf(
                OrderItemModel("sp9", "Moisturizing Bath Soap", 1, 35, "125g"),
                OrderItemModel("sp12", "Purified Water Bottle (1L)", 1, 25, "1 Litre")
            )
        ),
        CustomerOrderModel(
            orderId = "NN-84501",
            shopId = "s1",
            shopName = "Fresh Mart",
            orderDate = "18 Oct 2024",
            status = OrderStatus.READY,
            totalAmountRupees = 150,
            items = listOf(
                OrderItemModel("sp6", "Refined Cooking Oil (1L)", 1, 150, "1 Litre")
            )
        ),
        CustomerOrderModel(
            orderId = "NN-84390",
            shopId = "s10",
            shopName = "Care & Beauty",
            orderDate = "15 Oct 2024",
            status = OrderStatus.CANCELLED,
            totalAmountRupees = 180,
            items = listOf(
                OrderItemModel("sp10", "Herbal Shampoo (200ml)", 1, 180, "200ml")
            )
        )
    )
}
