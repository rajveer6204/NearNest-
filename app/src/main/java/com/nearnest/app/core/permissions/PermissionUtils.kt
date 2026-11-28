package com.nearnest.app.core.permissions

object PermissionUtils {
    const val LOCATION_PERMISSION_REQUEST_CODE = 1001

    val REQUIRED_LOCATION_PERMISSIONS = arrayOf(
        android.Manifest.permission.ACCESS_FINE_LOCATION,
        android.Manifest.permission.ACCESS_COARSE_LOCATION
    )
}
