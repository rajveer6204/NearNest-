package com.nearnest.app.features.splash

import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.shadow
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.graphics.drawscope.Fill
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import com.nearnest.app.core.theme.GreenPrimary
import com.nearnest.app.core.theme.GreenTertiary

/**
 * Custom NearNest Logo combining a Location Pin, House Roof, and Local Shop element.
 */
@Composable
fun NearNestLogo(
    modifier: Modifier = Modifier,
    size: Dp = 120.dp,
    badgeColor: Color = GreenPrimary,
    accentColor: Color = Color.White
) {
    Box(
        modifier = modifier
            .size(size)
            .shadow(
                elevation = 8.dp,
                shape = RoundedCornerShape(28.dp),
                clip = false,
                ambientColor = GreenPrimary.copy(alpha = 0.3f),
                spotColor = GreenPrimary.copy(alpha = 0.4f)
            )
            .clip(RoundedCornerShape(28.dp))
            .background(
                brush = Brush.verticalGradient(
                    colors = listOf(
                        badgeColor,
                        GreenTertiary
                    )
                )
            ),
        contentAlignment = Alignment.Center
    ) {
        Canvas(
            modifier = Modifier
                .size(size * 0.65f)
                .padding(4.dp)
        ) {
            val width = this.size.width
            val height = this.size.height

            // 1. Draw Location Pin Outer Path with Integrated House Roof
            val pinPath = Path().apply {
                // Pin head / House roof apex at top center
                moveTo(width * 0.5f, height * 0.05f)

                // Right roof / pin shoulder
                cubicTo(
                    width * 0.85f, height * 0.05f,
                    width * 0.95f, height * 0.35f,
                    width * 0.85f, height * 0.55f
                )

                // Taper down to location pin tip
                lineTo(width * 0.5f, height * 0.95f)

                // Left side taper up
                lineTo(width * 0.15f, height * 0.55f)

                // Left shoulder / roof curve back to top apex
                cubicTo(
                    width * 0.05f, height * 0.35f,
                    width * 0.15f, height * 0.05f,
                    width * 0.5f, height * 0.05f
                )
                close()
            }

            drawPath(
                path = pinPath,
                color = accentColor,
                style = Fill
            )

            // 2. Draw House & Local Store cutout inside the Pin
            val housePath = Path().apply {
                // Roof peak
                moveTo(width * 0.5f, height * 0.22f)
                // Right roof eave
                lineTo(width * 0.72f, height * 0.40f)
                // Right wall
                lineTo(width * 0.65f, height * 0.60f)
                // Bottom floor
                lineTo(width * 0.35f, height * 0.60f)
                // Left wall
                lineTo(width * 0.28f, height * 0.40f)
                close()
            }

            drawPath(
                path = housePath,
                color = badgeColor,
                style = Fill
            )

            // 3. Draw Store Door / Shopping Bag Arch inside House
            val doorPath = Path().apply {
                moveTo(width * 0.43f, height * 0.60f)
                lineTo(width * 0.43f, height * 0.46f)
                cubicTo(
                    width * 0.43f, height * 0.42f,
                    width * 0.57f, height * 0.42f,
                    width * 0.57f, height * 0.46f
                )
                lineTo(width * 0.57f, height * 0.60f)
                close()
            }

            drawPath(
                path = doorPath,
                color = accentColor,
                style = Fill
            )

            // 4. Little Location Dot above Door
            drawCircle(
                color = accentColor,
                radius = width * 0.045f,
                center = androidx.compose.ui.geometry.Offset(width * 0.5f, height * 0.34f)
            )
        }
    }
}
