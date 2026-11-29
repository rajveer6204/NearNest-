package com.nearnest.app.features.authentication

import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp

@Composable
fun GoogleLoginButton(
    onClick: () -> Unit,
    modifier: Modifier = Modifier
) {
    OutlinedButton(
        onClick = onClick,
        modifier = modifier
            .fillMaxWidth()
            .height(50.dp),
        shape = RoundedCornerShape(12.dp),
        border = BorderStroke(1.dp, MaterialTheme.colorScheme.outline.copy(alpha = 0.5f))
    ) {
        Row(
            verticalAlignment = Alignment.CenterVertically
        ) {
            // Drawn Google 'G' Icon Canvas
            Canvas(modifier = Modifier.size(20.dp)) {
                val w = size.width
                val h = size.height

                // Draw Blue Arc
                drawArc(
                    color = Color(0xFF4285F4),
                    startAngle = 0f,
                    sweepAngle = 180f,
                    useCenter = true
                )
                // Draw Red Arc
                drawArc(
                    color = Color(0xFFEA4335),
                    startAngle = 180f,
                    sweepAngle = 90f,
                    useCenter = true
                )
                // Draw Yellow Arc
                drawArc(
                    color = Color(0xFFFBBC05),
                    startAngle = 270f,
                    sweepAngle = 90f,
                    useCenter = true
                )
                // Center cutout
                drawCircle(
                    color = Color.White,
                    radius = w * 0.35f
                )
            }

            Spacer(modifier = Modifier.width(12.dp))

            Text(
                text = "Continue with Google",
                style = MaterialTheme.typography.titleMedium.copy(
                    fontWeight = FontWeight.SemiBold,
                    fontSize = 15.sp
                ),
                color = MaterialTheme.colorScheme.onSurface
            )
        }
    }
}
