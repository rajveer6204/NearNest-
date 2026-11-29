package com.nearnest.app.data.repositories.firestore

import com.google.firebase.firestore.FirebaseFirestore
import com.nearnest.app.data.models.firestore.FirestoreShop
import kotlinx.coroutines.channels.awaitClose
import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.flow.callbackFlow
import kotlinx.coroutines.tasks.await

interface ShopFirestoreRepository {
    fun getShop(shopId: String): Flow<Result<FirestoreShop?>>
    fun getAllShops(): Flow<Result<List<FirestoreShop>>>
    suspend fun createOrUpdateShop(shop: FirestoreShop): Result<Unit>
}

class FirestoreShopRepository(
    private val firestore: FirebaseFirestore = FirebaseFirestore.getInstance()
) : ShopFirestoreRepository {

    override fun getShop(shopId: String): Flow<Result<FirestoreShop?>> = callbackFlow {
        if (shopId.isBlank()) {
            trySend(Result.success(null))
            close()
            return@callbackFlow
        }

        val listener = firestore.collection(FirestoreCollections.SHOPS)
            .document(shopId)
            .addSnapshotListener { snapshot, error ->
                if (error != null) {
                    trySend(Result.failure(error))
                    return@addSnapshotListener
                }
                val shop = snapshot?.toObject(FirestoreShop::class.java)
                trySend(Result.success(shop))
            }

        awaitClose { listener.remove() }
    }

    override fun getAllShops(): Flow<Result<List<FirestoreShop>>> = callbackFlow {
        val listener = firestore.collection(FirestoreCollections.SHOPS)
            .addSnapshotListener { snapshot, error ->
                if (error != null) {
                    trySend(Result.failure(error))
                    return@addSnapshotListener
                }
                val shops = snapshot?.documents?.mapNotNull { doc ->
                    doc.toObject(FirestoreShop::class.java)
                } ?: emptyList()
                trySend(Result.success(shops))
            }

        awaitClose { listener.remove() }
    }

    override suspend fun createOrUpdateShop(shop: FirestoreShop): Result<Unit> {
        return try {
            if (shop.shopId.isBlank()) {
                return Result.failure(IllegalArgumentException("Shop ID cannot be empty"))
            }
            firestore.collection(FirestoreCollections.SHOPS)
                .document(shop.shopId)
                .set(shop)
                .await()
            Result.success(Unit)
        } catch (e: Exception) {
            Result.failure(e)
        }
    }
}
