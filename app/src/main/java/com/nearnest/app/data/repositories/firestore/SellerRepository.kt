package com.nearnest.app.data.repositories.firestore

import com.google.firebase.firestore.FirebaseFirestore
import com.nearnest.app.data.models.firestore.SellerProfileDoc
import kotlinx.coroutines.channels.awaitClose
import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.flow.callbackFlow
import kotlinx.coroutines.tasks.await

interface SellerRepository {
    fun getSellerProfile(uid: String): Flow<Result<SellerProfileDoc?>>
    suspend fun saveSellerProfile(sellerProfile: SellerProfileDoc): Result<Unit>
}

class FirestoreSellerRepository(
    private val firestore: FirebaseFirestore = FirebaseFirestore.getInstance()
) : SellerRepository {

    override fun getSellerProfile(uid: String): Flow<Result<SellerProfileDoc?>> = callbackFlow {
        if (uid.isBlank()) {
            trySend(Result.success(null))
            close()
            return@callbackFlow
        }

        val listener = firestore.collection(FirestoreCollections.SELLERS)
            .document(uid)
            .addSnapshotListener { snapshot, error ->
                if (error != null) {
                    trySend(Result.failure(error))
                    return@addSnapshotListener
                }
                val profile = snapshot?.toObject(SellerProfileDoc::class.java)
                trySend(Result.success(profile))
            }

        awaitClose { listener.remove() }
    }

    override suspend fun saveSellerProfile(sellerProfile: SellerProfileDoc): Result<Unit> {
        return try {
            if (sellerProfile.uid.isBlank()) {
                return Result.failure(IllegalArgumentException("Seller UID cannot be empty"))
            }
            // Enforce default PENDING approval status on seller registration to maintain security
            val securedProfile = if (sellerProfile.approvalStatus.isBlank()) {
                sellerProfile.copy(approvalStatus = "PENDING")
            } else {
                sellerProfile
            }

            firestore.collection(FirestoreCollections.SELLERS)
                .document(securedProfile.uid)
                .set(securedProfile)
                .await()
            Result.success(Unit)
        } catch (e: Exception) {
            Result.failure(e)
        }
    }
}
