package com.nearnest.app.data.repositories.firestore

import com.google.firebase.firestore.FirebaseFirestore
import com.google.firebase.firestore.Query
import com.nearnest.app.data.models.firestore.OrderDoc
import kotlinx.coroutines.channels.awaitClose
import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.flow.callbackFlow
import kotlinx.coroutines.tasks.await

interface OrderRepository {
    suspend fun createOrders(orders: List<OrderDoc>): Result<List<String>>
    fun getCustomerOrders(customerUid: String): Flow<Result<List<OrderDoc>>>
    fun getSellerOrders(shopId: String): Flow<Result<List<OrderDoc>>>
    fun getSellerOrdersByUid(sellerUid: String): Flow<Result<List<OrderDoc>>>
    fun getOrderById(orderId: String): Flow<Result<OrderDoc?>>
    suspend fun updateOrderStatus(orderId: String, newStatus: String): Result<Unit>
}

class FirestoreOrderRepository(
    private val firestore: FirebaseFirestore = FirebaseFirestore.getInstance()
) : OrderRepository {

    override suspend fun createOrders(orders: List<OrderDoc>): Result<List<String>> {
        if (orders.isEmpty()) return Result.success(emptyList())

        return try {
            val batch = firestore.batch()
            val createdIds = mutableListOf<String>()

            orders.forEach { order ->
                val docRef = if (order.orderId.isNotBlank()) {
                    firestore.collection(FirestoreCollections.ORDERS).document(order.orderId)
                } else {
                    firestore.collection(FirestoreCollections.ORDERS).document()
                }

                val finalOrderId = docRef.id
                createdIds.add(finalOrderId)

                val finalOrder = order.copy(
                    orderId = finalOrderId,
                    createdAt = System.currentTimeMillis(),
                    updatedAt = System.currentTimeMillis()
                )

                batch.set(docRef, finalOrder)
            }

            batch.commit().await()
            Result.success(createdIds)
        } catch (e: Exception) {
            Result.failure(e)
        }
    }

    override fun getCustomerOrders(customerUid: String): Flow<Result<List<OrderDoc>>> = callbackFlow {
        if (customerUid.isBlank()) {
            trySend(Result.success(emptyList()))
            close()
            return@callbackFlow
        }

        val listener = firestore.collection(FirestoreCollections.ORDERS)
            .whereEqualTo("customerUid", customerUid)
            .orderBy("createdAt", Query.Direction.DESCENDING)
            .addSnapshotListener { snapshot, error ->
                if (error != null) {
                    trySend(Result.failure(error))
                    return@addSnapshotListener
                }

                val orderList = snapshot?.documents?.mapNotNull { doc ->
                    doc.toObject(OrderDoc::class.java)
                } ?: emptyList()

                trySend(Result.success(orderList))
            }

        awaitClose { listener.remove() }
    }

    override fun getSellerOrders(shopId: String): Flow<Result<List<OrderDoc>>> = callbackFlow {
        if (shopId.isBlank()) {
            trySend(Result.success(emptyList()))
            close()
            return@callbackFlow
        }

        val listener = firestore.collection(FirestoreCollections.ORDERS)
            .whereEqualTo("shopId", shopId)
            .orderBy("createdAt", Query.Direction.DESCENDING)
            .addSnapshotListener { snapshot, error ->
                if (error != null) {
                    trySend(Result.failure(error))
                    return@addSnapshotListener
                }

                val orderList = snapshot?.documents?.mapNotNull { doc ->
                    doc.toObject(OrderDoc::class.java)
                } ?: emptyList()

                trySend(Result.success(orderList))
            }

        awaitClose { listener.remove() }
    }

    override fun getSellerOrdersByUid(sellerUid: String): Flow<Result<List<OrderDoc>>> = callbackFlow {
        if (sellerUid.isBlank()) {
            trySend(Result.success(emptyList()))
            close()
            return@callbackFlow
        }

        val listener = firestore.collection(FirestoreCollections.ORDERS)
            .whereEqualTo("sellerUid", sellerUid)
            .orderBy("createdAt", Query.Direction.DESCENDING)
            .addSnapshotListener { snapshot, error ->
                if (error != null) {
                    trySend(Result.failure(error))
                    return@addSnapshotListener
                }

                val orderList = snapshot?.documents?.mapNotNull { doc ->
                    doc.toObject(OrderDoc::class.java)
                } ?: emptyList()

                trySend(Result.success(orderList))
            }

        awaitClose { listener.remove() }
    }

    override fun getOrderById(orderId: String): Flow<Result<OrderDoc?>> = callbackFlow {
        if (orderId.isBlank()) {
            trySend(Result.success(null))
            close()
            return@callbackFlow
        }

        val listener = firestore.collection(FirestoreCollections.ORDERS)
            .document(orderId)
            .addSnapshotListener { snapshot, error ->
                if (error != null) {
                    trySend(Result.failure(error))
                    return@addSnapshotListener
                }

                val order = snapshot?.toObject(OrderDoc::class.java)
                trySend(Result.success(order))
            }

        awaitClose { listener.remove() }
    }

    override suspend fun updateOrderStatus(orderId: String, newStatus: String): Result<Unit> {
        return try {
            if (orderId.isBlank()) {
                return Result.failure(IllegalArgumentException("Order ID cannot be empty"))
            }

            firestore.collection(FirestoreCollections.ORDERS)
                .document(orderId)
                .update(
                    mapOf(
                        "orderStatus" to newStatus,
                        "updatedAt" to System.currentTimeMillis()
                    )
                )
                .await()

            Result.success(Unit)
        } catch (e: Exception) {
            Result.failure(e)
        }
    }
}
