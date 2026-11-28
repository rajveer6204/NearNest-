package com.nearnest.app.di

import android.content.Context
import com.google.firebase.firestore.FirebaseFirestore
import com.nearnest.app.data.local.UserPreferences
import com.nearnest.app.data.repositories.AuthRepository
import com.nearnest.app.data.repositories.FcmNotificationRepository
import com.nearnest.app.data.repositories.FirebaseAuthRepository
import com.nearnest.app.data.repositories.NotificationRepository
import com.nearnest.app.data.repositories.firestore.CustomerRepository
import com.nearnest.app.data.repositories.firestore.FirestoreCustomerRepository
import com.nearnest.app.data.repositories.firestore.FirestoreProductRepository
import com.nearnest.app.data.repositories.firestore.FirestoreSellerRepository
import com.nearnest.app.data.repositories.firestore.FirestoreShopRepository
import com.nearnest.app.data.repositories.firestore.ProductFirestoreRepository
import com.nearnest.app.data.repositories.firestore.SellerRepository
import com.nearnest.app.data.repositories.firestore.ShopFirestoreRepository

class AppContainer(private val context: Context) {
    val userPreferences: UserPreferences by lazy {
        UserPreferences(context)
    }

    val authRepository: AuthRepository by lazy {
        FirebaseAuthRepository()
    }

    val firestore: FirebaseFirestore by lazy {
        FirebaseFirestore.getInstance()
    }

    val customerRepository: CustomerRepository by lazy {
        FirestoreCustomerRepository(firestore)
    }

    val sellerRepository: SellerRepository by lazy {
        FirestoreSellerRepository(firestore)
    }

    val shopFirestoreRepository: ShopFirestoreRepository by lazy {
        FirestoreShopRepository(firestore)
    }

    val productFirestoreRepository: ProductFirestoreRepository by lazy {
        FirestoreProductRepository(firestore)
    }

    val notificationRepository: NotificationRepository by lazy {
        FcmNotificationRepository()
    }
}
