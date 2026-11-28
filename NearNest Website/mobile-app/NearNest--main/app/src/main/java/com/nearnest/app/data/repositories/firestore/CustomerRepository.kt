package com.nearnest.app.data.repositories.firestore

import com.google.firebase.firestore.FirebaseFirestore
import com.nearnest.app.data.models.firestore.CustomerProfileDoc
import kotlinx.coroutines.channels.awaitClose
import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.flow.callbackFlow
import kotlinx.coroutines.tasks.await

interface CustomerRepository {
    fun getCustomerProfile(uid: String): Flow<Result<CustomerProfileDoc?>>
    suspend fun saveCustomerProfile(customerProfile: CustomerProfileDoc): Result<Unit>
}

class FirestoreCustomerRepository(
    private val firestore: FirebaseFirestore = FirebaseFirestore.getInstance()
) : CustomerRepository {

    override fun getCustomerProfile(uid: String): Flow<Result<CustomerProfileDoc?>> = callbackFlow {
        if (uid.isBlank()) {
            trySend(Result.success(null))
            close()
            return@callbackFlow
        }

        val listener = firestore.collection(FirestoreCollections.USERS)
            .document(uid)
            .addSnapshotListener { snapshot, error ->
                if (error != null) {
                    trySend(Result.failure(error))
                    return@addSnapshotListener
                }
                val profile = snapshot?.toObject(CustomerProfileDoc::class.java)
                trySend(Result.success(profile))
            }

        awaitClose { listener.remove() }
    }

    override suspend fun saveCustomerProfile(customerProfile: CustomerProfileDoc): Result<Unit> {
        return try {
            if (customerProfile.uid.isBlank()) {
                return Result.failure(IllegalArgumentException("Customer UID cannot be empty"))
            }
            firestore.collection(FirestoreCollections.USERS)
                .document(customerProfile.uid)
                .set(customerProfile)
                .await()
            Result.success(Unit)
        } catch (e: Exception) {
            Result.failure(e)
        }
    }
}
