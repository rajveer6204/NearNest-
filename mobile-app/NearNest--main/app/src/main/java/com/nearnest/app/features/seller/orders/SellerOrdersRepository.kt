package com.nearnest.app.features.seller.orders

import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.update

object SellerOrdersRepository {

    private val initialOrders = listOf(
        SellerOrderModel(
            orderId = "NN-84920",
            customerName = "Rahul Sharma",
            customerPhone = "+91 98765 43210",
            deliveryAddress = "Flat 302, Green Heights, Sector 12, New Delhi",
            orderTime = "10 mins ago",
            status = SellerOrderStatus.NEW,
            paymentMethod = "Cash on Delivery (COD)",
            totalAmountRupees = 200,
            items = listOf(
                SellerOrderItem("sp1", "Fresh Toned Milk (1L)", 2, 60, "1 Litre"),
                SellerOrderItem("sp3", "Premium Basmati Rice (1kg)", 1, 80, "1 kg")
            )
        ),
        SellerOrderModel(
            orderId = "NN-84918",
            customerName = "Priya Verma",
            customerPhone = "+91 98123 45678",
            deliveryAddress = "House 14, Main Market, Sector 12, New Delhi",
            orderTime = "25 mins ago",
            status = SellerOrderStatus.NEW,
            paymentMethod = "UPI (GPay)",
            totalAmountRupees = 350,
            items = listOf(
                SellerOrderItem("sp6", "Refined Cooking Oil (1L)", 2, 150, "1 Litre"),
                SellerOrderItem("sp7", "Pure Refined Sugar (1kg)", 1, 45, "1 kg")
            )
        ),
        SellerOrderModel(
            orderId = "NN-84915",
            customerName = "Amit Patel",
            customerPhone = "+91 97654 32109",
            deliveryAddress = "Apt 201, Sunshine Residency, Sector 12, New Delhi",
            orderTime = "1 hr ago",
            status = SellerOrderStatus.ACCEPTED,
            paymentMethod = "Cash on Delivery (COD)",
            totalAmountRupees = 120,
            items = listOf(
                SellerOrderItem("sp1", "Fresh Toned Milk (1L)", 2, 60, "1 Litre")
            )
        ),
        SellerOrderModel(
            orderId = "NN-84912",
            customerName = "Sneha Gupta",
            customerPhone = "+91 99887 76655",
            deliveryAddress = "Flat 105, Park View Apartments, Sector 12, New Delhi",
            orderTime = "1.5 hrs ago",
            status = SellerOrderStatus.PREPARING,
            paymentMethod = "UPI (PhonePe)",
            totalAmountRupees = 210,
            items = listOf(
                SellerOrderItem("sp2", "Whole Wheat Bread", 1, 40, "400g"),
                SellerOrderItem("sp8", "Premium Black Tea (250g)", 1, 110, "250g"),
                SellerOrderItem("sp1", "Fresh Toned Milk (1L)", 1, 60, "1 Litre")
            )
        ),
        SellerOrderModel(
            orderId = "NN-84910",
            customerName = "Vikram Malhotra",
            customerPhone = "+91 98221 13344",
            deliveryAddress = "Plot 88, Central Colony, Sector 12, New Delhi",
            orderTime = "2 hrs ago",
            status = SellerOrderStatus.READY,
            paymentMethod = "Cash on Delivery (COD)",
            totalAmountRupees = 180,
            items = listOf(
                SellerOrderItem("sp4", "Farm Fresh Eggs (6 Pack)", 2, 90, "6 Eggs")
            )
        ),
        SellerOrderModel(
            orderId = "NN-84905",
            customerName = "Ananya Roy",
            customerPhone = "+91 97112 23344",
            deliveryAddress = "Flat 401, Sapphire Towers, Sector 12, New Delhi",
            orderTime = "3 hrs ago",
            status = SellerOrderStatus.COMPLETED,
            paymentMethod = "UPI (Paytm)",
            totalAmountRupees = 150,
            items = listOf(
                SellerOrderItem("sp6", "Refined Cooking Oil (1L)", 1, 150, "1 Litre")
            )
        ),
        SellerOrderModel(
            orderId = "NN-84898",
            customerName = "Rohan Mehta",
            customerPhone = "+91 96543 21098",
            deliveryAddress = "House 77, Green Park, Sector 12, New Delhi",
            orderTime = "Yesterday, 06:15 PM",
            status = SellerOrderStatus.COMPLETED,
            paymentMethod = "Cash on Delivery (COD)",
            totalAmountRupees = 70,
            items = listOf(
                SellerOrderItem("sp2", "Whole Wheat Bread", 1, 40, "400g"),
                SellerOrderItem("sp5", "Butter Digestive Biscuits", 1, 30, "200g")
            )
        ),
        SellerOrderModel(
            orderId = "NN-84880",
            customerName = "Kavita Joshi",
            customerPhone = "+91 95432 10987",
            deliveryAddress = "Flat 12, Hill View Society, Sector 12, New Delhi",
            orderTime = "Yesterday, 04:00 PM",
            status = SellerOrderStatus.CANCELLED,
            paymentMethod = "Cash on Delivery (COD)",
            totalAmountRupees = 110,
            items = listOf(
                SellerOrderItem("sp8", "Premium Black Tea (250g)", 1, 110, "250g")
            )
        )
    )

    private val _orders = MutableStateFlow<List<SellerOrderModel>>(initialOrders)
    val orders: StateFlow<List<SellerOrderModel>> = _orders.asStateFlow()

    fun updateOrderStatus(orderId: String, newStatus: SellerOrderStatus) {
        _orders.update { list ->
            list.map { item ->
                if (item.orderId == orderId) {
                    item.copy(status = newStatus)
                } else {
                    item
                }
            }
        }
    }
}
