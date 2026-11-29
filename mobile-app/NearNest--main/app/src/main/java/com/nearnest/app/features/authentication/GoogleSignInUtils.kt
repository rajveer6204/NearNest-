package com.nearnest.app.features.authentication

import android.content.Context
import androidx.credentials.CredentialManager
import androidx.credentials.GetCredentialRequest
import androidx.credentials.exceptions.GetCredentialCancellationException
import androidx.credentials.exceptions.GetCredentialException
import com.google.android.libraries.identity.googleid.GetGoogleIdOption
import com.google.android.libraries.identity.googleid.GoogleIdTokenCredential
import com.nearnest.app.R
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.launch

fun launchGoogleSignIn(
    context: Context,
    coroutineScope: CoroutineScope,
    onSuccess: (idToken: String) -> Unit,
    onError: (String) -> Unit
) {
    val credentialManager = CredentialManager.create(context)

    val webClientId = try {
        context.getString(R.string.default_web_client_id)
    } catch (e: Exception) {
        "430927722357-nearnest-e14be.apps.googleusercontent.com"
    }

    val googleIdOption = GetGoogleIdOption.Builder()
        .setFilterByAuthorizedAccounts(false)
        .setServerClientId(webClientId)
        .setAutoSelectEnabled(false)
        .build()

    val request = GetCredentialRequest.Builder()
        .addCredentialOption(googleIdOption)
        .build()

    coroutineScope.launch {
        try {
            val result = credentialManager.getCredential(
                context = context,
                request = request
            )
            val credential = result.credential
            if (credential.type == GoogleIdTokenCredential.TYPE_GOOGLE_ID_TOKEN_CREDENTIAL) {
                val googleIdTokenCredential = GoogleIdTokenCredential.createFrom(credential.data)
                onSuccess(googleIdTokenCredential.idToken)
            } else {
                onError("Unsupported credential type received.")
            }
        } catch (e: GetCredentialCancellationException) {
            // User cancelled Google Sign-In prompt
        } catch (e: GetCredentialException) {
            onError(e.localizedMessage ?: "Google Sign-In failed.")
        } catch (e: Exception) {
            onError(e.localizedMessage ?: "Google Sign-In failed unexpectedly.")
        }
    }
}
