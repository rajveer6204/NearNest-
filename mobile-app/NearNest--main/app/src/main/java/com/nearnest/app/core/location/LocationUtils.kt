package com.nearnest.app.core.location

import android.annotation.SuppressLint
import android.content.Context
import android.location.Geocoder
import android.location.Location
import com.google.android.gms.location.LocationServices
import com.google.android.gms.location.Priority
import com.google.android.gms.tasks.CancellationTokenSource
import kotlinx.coroutines.tasks.await
import java.util.Locale

object LocationUtils {

    const val MAX_NEARBY_RADIUS_KM = 5.0

    /**
     * Calculates geographical distance between two coordinate pairs in kilometers.
     */
    fun calculateDistanceKm(
        lat1: Double, lon1: Double,
        lat2: Double, lon2: Double
    ): Double {
        val results = FloatArray(1)
        Location.distanceBetween(lat1, lon1, lat2, lon2, results)
        val distanceKm = (results[0] / 1000.0)
        return Math.round(distanceKm * 10.0) / 10.0
    }

    /**
     * Fetches current device location using FusedLocationProviderClient with fallback geocoding.
     */
    @SuppressLint("MissingPermission")
    suspend fun getCurrentLocation(context: Context): Result<UserLocation> {
        return try {
            val fusedLocationClient = LocationServices.getFusedLocationProviderClient(context)
            val cancellationTokenSource = CancellationTokenSource()

            val location: Location? = try {
                fusedLocationClient.getCurrentLocation(
                    Priority.PRIORITY_BALANCED_POWER_ACCURACY,
                    cancellationTokenSource.token
                ).await()
            } catch (e: Exception) {
                try {
                    fusedLocationClient.lastLocation.await()
                } catch (e2: Exception) {
                    null
                }
            }

            if (location != null) {
                val addressName = getAddressName(context, location.latitude, location.longitude)
                Result.success(UserLocation(location.latitude, location.longitude, addressName))
            } else {
                // Central reference location fallback if location fix unavailable
                Result.success(UserLocation(28.6139, 77.2090, "Central Sector (Default)"))
            }
        } catch (e: Exception) {
            Result.failure(e)
        }
    }

    @Suppress("DEPRECATION")
    private fun getAddressName(context: Context, latitude: Double, longitude: Double): String {
        return try {
            val geocoder = Geocoder(context, Locale.getDefault())
            val addresses = geocoder.getFromLocation(latitude, longitude, 1)
            if (!addresses.isNullOrEmpty()) {
                val address = addresses[0]
                val subLocality = address.subLocality ?: address.locality ?: address.subAdminArea
                if (!subLocality.isNullOrBlank()) {
                    val locality = address.locality ?: ""
                    if (locality.isNotBlank() && !subLocality.equals(locality, ignoreCase = true)) {
                        "$subLocality, $locality"
                    } else {
                        subLocality
                    }
                } else {
                    "Near Location"
                }
            } else {
                "Detected Area"
            }
        } catch (e: Exception) {
            "Detected Area"
        }
    }
}
