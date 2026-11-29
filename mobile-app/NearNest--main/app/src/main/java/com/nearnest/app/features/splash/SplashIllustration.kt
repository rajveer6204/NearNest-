package com.nearnest.app.features.splash

import androidx.compose.foundation.Canvas
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.graphics.PathEffect
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.unit.dp
import com.nearnest.app.core.theme.GreenPrimary
import com.nearnest.app.core.theme.GreenSecondary

/**
 * Vector illustration representing a nearby neighborhood with local shops,
 * houses, trees, and a local delivery route.
 */
@Composable
fun SplashIllustration(
    modifier: Modifier = Modifier,
    primaryColor: Color = GreenPrimary,
    secondaryColor: Color = GreenSecondary
) {
    Canvas(
        modifier = modifier
            .fillMaxWidth()
            .height(140.dp)
    ) {
        val w = size.width
        val h = size.height

        // Ground / Road Curve
        val groundPath = Path().apply {
            moveTo(0f, h * 0.85f)
            cubicTo(w * 0.25f, h * 0.82f, w * 0.75f, h * 0.88f, w, h * 0.84f)
        }
        drawPath(
            path = groundPath,
            color = primaryColor.copy(alpha = 0.2f),
            style = Stroke(width = 3.dp.toPx())
        )

        // Dotted location path on road
        val dashedPath = Path().apply {
            moveTo(w * 0.1f, h * 0.84f)
            cubicTo(w * 0.35f, h * 0.81f, w * 0.65f, h * 0.87f, w * 0.9f, h * 0.84f)
        }
        drawPath(
            path = dashedPath,
            color = primaryColor.copy(alpha = 0.4f),
            style = Stroke(
                width = 2.dp.toPx(),
                pathEffect = PathEffect.dashPathEffect(floatArrayOf(10f, 10f), 0f)
            )
        )

        // Shop 1 (Left Storefront with Awning)
        val storeLeft = w * 0.18f
        val storeWidth = w * 0.16f
        val storeHeight = h * 0.42f
        val storeTop = h * 0.84f - storeHeight

        // Store body
        drawRect(
            color = primaryColor.copy(alpha = 0.15f),
            topLeft = androidx.compose.ui.geometry.Offset(storeLeft, storeTop),
            size = androidx.compose.ui.geometry.Size(storeWidth, storeHeight)
        )
        // Store outline
        drawRect(
            color = primaryColor.copy(alpha = 0.6f),
            topLeft = androidx.compose.ui.geometry.Offset(storeLeft, storeTop),
            size = androidx.compose.ui.geometry.Size(storeWidth, storeHeight),
            style = Stroke(width = 2.dp.toPx())
        )
        // Store Awning
        val awningPath = Path().apply {
            moveTo(storeLeft - 6f, storeTop)
            lineTo(storeLeft + storeWidth + 6f, storeTop)
            lineTo(storeLeft + storeWidth + 2f, storeTop + h * 0.10f)
            lineTo(storeLeft - 2f, storeTop + h * 0.10f)
            close()
        }
        drawPath(path = awningPath, color = secondaryColor.copy(alpha = 0.85f))

        // Store Door
        drawRect(
            color = primaryColor.copy(alpha = 0.7f),
            topLeft = androidx.compose.ui.geometry.Offset(storeLeft + storeWidth * 0.35f, storeTop + storeHeight * 0.5f),
            size = androidx.compose.ui.geometry.Size(storeWidth * 0.3f, storeHeight * 0.5f)
        )

        // Center Main Local Marketplace Hub Building
        val hubLeft = w * 0.42f
        val hubWidth = w * 0.22f
        val hubHeight = h * 0.55f
        val hubTop = h * 0.84f - hubHeight

        // Main building body
        drawRect(
            color = primaryColor.copy(alpha = 0.12f),
            topLeft = androidx.compose.ui.geometry.Offset(hubLeft, hubTop),
            size = androidx.compose.ui.geometry.Size(hubWidth, hubHeight)
        )
        drawRect(
            color = primaryColor.copy(alpha = 0.7f),
            topLeft = androidx.compose.ui.geometry.Offset(hubLeft, hubTop),
            size = androidx.compose.ui.geometry.Size(hubWidth, hubHeight),
            style = Stroke(width = 2.dp.toPx())
        )
        // Triangular Roof Peak
        val roofPath = Path().apply {
            moveTo(hubLeft - 8f, hubTop)
            lineTo(hubLeft + hubWidth / 2, hubTop - h * 0.16f)
            lineTo(hubLeft + hubWidth + 8f, hubTop)
            close()
        }
        drawPath(path = roofPath, color = primaryColor.copy(alpha = 0.9f))

        // Center Window / Badge
        drawCircle(
            color = secondaryColor.copy(alpha = 0.8f),
            radius = hubWidth * 0.18f,
            center = androidx.compose.ui.geometry.Offset(hubLeft + hubWidth / 2, hubTop + hubHeight * 0.32f)
        )

        // Shop 2 (Right House / Local Grocery)
        val houseLeft = w * 0.70f
        val houseWidth = w * 0.15f
        val houseHeight = h * 0.38f
        val houseTop = h * 0.84f - houseHeight

        drawRect(
            color = primaryColor.copy(alpha = 0.15f),
            topLeft = androidx.compose.ui.geometry.Offset(houseLeft, houseTop),
            size = androidx.compose.ui.geometry.Size(houseWidth, houseHeight)
        )
        drawRect(
            color = primaryColor.copy(alpha = 0.5f),
            topLeft = androidx.compose.ui.geometry.Offset(houseLeft, houseTop),
            size = androidx.compose.ui.geometry.Size(houseWidth, houseHeight),
            style = Stroke(width = 2.dp.toPx())
        )
        // Slanted Roof
        val rightRoof = Path().apply {
            moveTo(houseLeft - 4f, houseTop)
            lineTo(houseLeft + houseWidth / 2, houseTop - h * 0.12f)
            lineTo(houseLeft + houseWidth + 4f, houseTop)
            close()
        }
        drawPath(path = rightRoof, color = secondaryColor.copy(alpha = 0.7f))

        // Trees (Greenery)
        // Tree Left
        drawCircle(
            color = secondaryColor.copy(alpha = 0.6f),
            radius = 16.dp.toPx(),
            center = androidx.compose.ui.geometry.Offset(w * 0.08f, h * 0.68f)
        )
        drawLine(
            color = primaryColor.copy(alpha = 0.6f),
            start = androidx.compose.ui.geometry.Offset(w * 0.08f, h * 0.68f + 16.dp.toPx()),
            end = androidx.compose.ui.geometry.Offset(w * 0.08f, h * 0.84f),
            strokeWidth = 3.dp.toPx()
        )

        // Tree Right
        drawCircle(
            color = secondaryColor.copy(alpha = 0.6f),
            radius = 18.dp.toPx(),
            center = androidx.compose.ui.geometry.Offset(w * 0.90f, h * 0.65f)
        )
        drawLine(
            color = primaryColor.copy(alpha = 0.6f),
            start = androidx.compose.ui.geometry.Offset(w * 0.90f, h * 0.65f + 18.dp.toPx()),
            end = androidx.compose.ui.geometry.Offset(w * 0.90f, h * 0.84f),
            strokeWidth = 3.dp.toPx()
        )
    }
}
