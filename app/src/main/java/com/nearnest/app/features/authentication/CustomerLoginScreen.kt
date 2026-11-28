package com.nearnest.app.features.authentication

import androidx.compose.runtime.Composable
import androidx.compose.ui.tooling.preview.Preview
import com.nearnest.app.core.theme.NearNestTheme

@Composable
fun CustomerLoginScreen(
    onBackClick: () -> Unit = {},
    onSignUpClick: () -> Unit = {},
    onLoginSuccess: () -> Unit = {}
) {
    LoginScreen(
        role = "CUSTOMER",
        onBackClick = onBackClick,
        onSignUpClick = onSignUpClick,
        onLoginSuccess = onLoginSuccess
    )
}

@Preview(showBackground = true, showSystemUi = true)
@Composable
fun CustomerLoginScreenPreview() {
    NearNestTheme {
        CustomerLoginScreen()
    }
}
