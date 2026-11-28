package com.nearnest.app.features.seller.products

import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.update

object SellerProductsRepository {

    val categoriesList = listOf(
        "Grocery",
        "Fruits & Vegetables",
        "Dairy & Bakery",
        "Food & Beverages",
        "Stationery & Books",
        "Hardware & Tools",
        "Electronics",
        "Clothing",
        "Beauty & Personal Care",
        "Home & Kitchen",
        "Pharmacy",
        "Others"
    )

    val unitsList = listOf(
        "Piece",
        "Kg",
        "Gram",
        "Litre",
        "Ml",
        "Packet",
        "Box",
        "Dozen",
        "Bottle",
        "Other"
    )

    private val initialProducts = listOf(
        SellerProductModel("sp1", "Fresh Toned Milk (1L)", "Dairy & Bakery", "Fresh pasteurized toned milk", 60, "Litre", 20, true),
        SellerProductModel("sp2", "Whole Wheat Bread", "Dairy & Bakery", "Freshly baked 100% whole wheat bread", 40, "Packet", 8, true),
        SellerProductModel("sp3", "Premium Basmati Rice (1kg)", "Grocery", "Aromatic long-grain Basmati rice", 80, "Kg", 15, true),
        SellerProductModel("sp4", "Farm Fresh Eggs (6 Pack)", "Dairy & Bakery", "High protein fresh farm eggs", 90, "Box", 4, true),
        SellerProductModel("sp5", "Butter Digestive Biscuits", "Dairy & Bakery", "Fiber rich butter digestive biscuits", 30, "Packet", 0, true),
        SellerProductModel("sp6", "Refined Cooking Oil (1L)", "Grocery", "Light healthy refined sunflower oil", 150, "Litre", 12, true),
        SellerProductModel("sp7", "Pure Refined Sugar (1kg)", "Grocery", "Sulfur-free white refined sugar", 45, "Kg", 25, true),
        SellerProductModel("sp8", "Premium Black Tea (250g)", "Food & Beverages", "Strong Assam black tea leaves", 110, "Packet", 3, false)
    )

    private val _products = MutableStateFlow<List<SellerProductModel>>(initialProducts)
    val products: StateFlow<List<SellerProductModel>> = _products.asStateFlow()

    fun addProduct(product: SellerProductModel) {
        _products.update { current ->
            current + product
        }
    }

    fun updateProduct(updatedProduct: SellerProductModel) {
        _products.update { current ->
            current.map { item ->
                if (item.id == updatedProduct.id) updatedProduct else item
            }
        }
    }

    fun deleteProduct(productId: String) {
        _products.update { current ->
            current.filterNot { it.id == productId }
        }
    }

    fun updateStock(productId: String, delta: Int) {
        _products.update { current ->
            current.map { item ->
                if (item.id == productId) {
                    val newQty = (item.stockQuantity + delta).coerceAtLeast(0)
                    item.copy(stockQuantity = newQty)
                } else {
                    item
                }
            }
        }
    }

    fun toggleAvailability(productId: String) {
        _products.update { current ->
            current.map { item ->
                if (item.id == productId) {
                    item.copy(isAvailable = !item.isAvailable)
                } else {
                    item
                }
            }
        }
    }

    fun getProductById(productId: String): SellerProductModel? {
        return _products.value.find { it.id == productId }
    }
}
