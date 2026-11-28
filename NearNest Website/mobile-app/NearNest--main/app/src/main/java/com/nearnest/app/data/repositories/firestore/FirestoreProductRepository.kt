package com.nearnest.app.data.repositories.firestore

import com.google.firebase.firestore.FirebaseFirestore
import com.nearnest.app.data.models.firestore.FirestoreProduct
import kotlinx.coroutines.channels.awaitClose
import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.flow.callbackFlow
import kotlinx.coroutines.tasks.await

interface ProductFirestoreRepository {
    fun getProduct(productId: String): Flow<Result<FirestoreProduct?>>
    fun getProductsForShop(shopId: String): Flow<Result<List<FirestoreProduct>>>
    suspend fun createOrUpdateProduct(product: FirestoreProduct): Result<Unit>
    suspend fun deleteProduct(productId: String): Result<Unit>
}

class FirestoreProductRepository(
    private val firestore: FirebaseFirestore = FirebaseFirestore.getInstance()
) : ProductFirestoreRepository {

    override fun getProduct(productId: String): Flow<Result<FirestoreProduct?>> = callbackFlow {
        if (productId.isBlank()) {
            trySend(Result.success(null))
            close()
            return@callbackFlow
        }

        val listener = firestore.collection(FirestoreCollections.PRODUCTS)
            .document(productId)
            .addSnapshotListener { snapshot, error ->
                if (error != null) {
                    trySend(Result.failure(error))
                    return@addSnapshotListener
                }
                val product = snapshot?.toObject(FirestoreProduct::class.java)
                trySend(Result.success(product))
            }

        awaitClose { listener.remove() }
    }

    override fun getProductsForShop(shopId: String): Flow<Result<List<FirestoreProduct>>> = callbackFlow {
        if (shopId.isBlank()) {
            trySend(Result.success(emptyList()))
            close()
            return@callbackFlow
        }

        val listener = firestore.collection(FirestoreCollections.PRODUCTS)
            .whereEqualTo("shopId", shopId)
            .addSnapshotListener { snapshot, error ->
                if (error != null) {
                    trySend(Result.failure(error))
                    return@addSnapshotListener
                }
                val products = snapshot?.documents?.mapNotNull { doc ->
                    doc.toObject(FirestoreProduct::class.java)
                } ?: emptyList()
                trySend(Result.success(products))
            }

        awaitClose { listener.remove() }
    }

    override suspend fun createOrUpdateProduct(product: FirestoreProduct): Result<Unit> {
        return try {
            if (product.productId.isBlank()) {
                return Result.failure(IllegalArgumentException("Product ID cannot be empty"))
            }
            firestore.collection(FirestoreCollections.PRODUCTS)
                .document(product.productId)
                .set(product)
                .await()
            Result.success(Unit)
        } catch (e: Exception) {
            Result.failure(e)
        }
    }

    override suspend fun deleteProduct(productId: String): Result<Unit> {
        return try {
            if (productId.isBlank()) {
                return Result.failure(IllegalArgumentException("Product ID cannot be empty"))
            }
            firestore.collection(FirestoreCollections.PRODUCTS)
                .document(productId)
                .delete()
                .await()
            Result.success(Unit)
        } catch (e: Exception) {
            Result.failure(e)
        }
    }
}
