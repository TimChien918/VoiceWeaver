package com.speakmylife.app.ui

import android.graphics.ColorMatrix
import android.graphics.ColorMatrixColorFilter
import android.graphics.RenderEffect
import android.graphics.Shader
import android.os.Build
import androidx.compose.runtime.Composable
import androidx.compose.runtime.Stable
import androidx.compose.runtime.compositionLocalOf
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.runtime.snapshots.Snapshot
import androidx.compose.ui.Modifier
import androidx.compose.ui.composed
import androidx.compose.ui.draw.drawBehind
import androidx.compose.ui.draw.drawWithContent
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.graphics.addOutline
import androidx.compose.ui.graphics.RectangleShape
import androidx.compose.ui.graphics.Shape
import androidx.compose.ui.graphics.asComposeRenderEffect
import androidx.compose.ui.graphics.drawscope.clipPath
import androidx.compose.ui.graphics.drawscope.clipRect
import androidx.compose.ui.graphics.drawscope.translate
import androidx.compose.ui.graphics.layer.GraphicsLayer
import androidx.compose.ui.graphics.layer.drawLayer
import androidx.compose.ui.graphics.rememberGraphicsLayer
import androidx.compose.ui.layout.onGloballyPositioned
import androidx.compose.ui.layout.positionInRoot
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.IntSize
import androidx.compose.ui.unit.dp
import kotlin.math.ceil

/*
 * 真正的「毛玻璃」：模糊玻璃「後面」的內容（對齊 Apple 的 .ultraThinMaterial／Liquid Glass）。
 *
 * Compose 的 Modifier.blur 只能模糊元件自己，所以做法跟 Haze 這類函式庫一樣：
 *   1. [glassBackdropSource]：把可以從玻璃下面捲過去的內容（首頁清單、各分頁內容）
 *      每一幀錄進一個 GraphicsLayer，照常畫出來；
 *   2. [glassBackdropBlur]：玻璃元件（標題列、導覽列）把那個 layer 對齊自己的位置畫一次，
 *      套上 Android 12+ 的 RenderEffect：高斯模糊（預設 24dp）＋飽和度 1.8 倍（Apple 的 vibrancy），
 *      之後 [liquidGlassBar] 再疊半透明底色、高光描邊。
 *
 * Android 12 以下沒有 RenderEffect：不模糊，只剩半透明底色（退化成舊版玻璃）。
 * 毛玻璃關掉、或高對比時，呼叫端不要加這兩個 modifier（或傳 null）。
 *
 * 玻璃元件**不能**放在自己的 source 裡面（自己畫自己＝無限遞迴），所以 source 只包內容，
 * 玻璃列放在 source 之外（同一個 Scaffold 的 topBar／bottomBar）。
 */

/** 一片可以被玻璃模糊的背景：source 把內容錄進 [layer]，玻璃元件讀它。 */
@Stable
class GlassBackdrop internal constructor(internal val layer: GraphicsLayer) {
    /** source 在整個畫面上的位置，玻璃元件用它算出自己對應到 layer 的哪一塊。 */
    internal var origin: Offset = Offset.Zero
    internal var recorded: Boolean = false
    /** source 每重畫一次就 +1；玻璃元件在 draw 階段讀它，內容一捲動玻璃就跟著重畫。 */
    internal var version by mutableIntStateOf(0)
}

/** 目前畫面上有沒有可以模糊的 backdrop；沒有時玻璃只畫半透明底色。 */
val LocalGlassBackdrop = compositionLocalOf<GlassBackdrop?> { null }

/** 這台機器做不做得到「模糊後面的內容」（Android 12 / API 31 起）。 */
val glassBlurSupported: Boolean get() = Build.VERSION.SDK_INT >= Build.VERSION_CODES.S

@Composable
fun rememberGlassBackdrop(): GlassBackdrop {
    val layer = rememberGraphicsLayer()
    return remember(layer) { GlassBackdrop(layer) }
}

/** 把這個元件的內容錄進 [backdrop]，讓玻璃可以模糊它。[backdrop] 為 null 時什麼都不做。 */
fun Modifier.glassBackdropSource(backdrop: GlassBackdrop?): Modifier =
    if (backdrop == null || !glassBlurSupported) this
    else this
        .onGloballyPositioned { backdrop.origin = it.positionInRoot() }
        .drawWithContent {
            backdrop.layer.record { this@drawWithContent.drawContent() }
            drawLayer(backdrop.layer)
            backdrop.recorded = true
            // 寫狀態但不訂閱它：只通知玻璃元件重畫，自己不會因此再重畫一次
            Snapshot.withoutReadObservation { backdrop.version++ }
        }

/**
 * 在這個元件「後面」畫出模糊＋提彩的 [backdrop]。要放在底色（[liquidGlassBar]／[liquidGlass]）之前，
 * 底色才會疊在模糊的上面。
 */
fun Modifier.glassBackdropBlur(
    backdrop: GlassBackdrop?,
    shape: Shape = RectangleShape,
    blurRadius: Dp = 24.dp,
    saturation: Float = 1.8f,
    /**
     * 先鋪的不透明底色（通常是頁面底色）。內容延伸到玻璃後面，真正的內容就在玻璃正下方；
     * 不先蓋掉，清晰的原文會從半透明的模糊層透出來，看起來就像沒模糊。
     */
    underlay: androidx.compose.ui.graphics.Color? = null,
): Modifier = if (backdrop == null || !glassBlurSupported) this else composed {
    val blurLayer = rememberGraphicsLayer()
    val pos = remember { arrayOf(Offset.Zero) }
    this
        .onGloballyPositioned { pos[0] = it.positionInRoot() }
        .drawBehind {
            @Suppress("UNUSED_VARIABLE") val v = backdrop.version  // 訂閱：內容變了就重畫
            if (!backdrop.recorded || size.width <= 0f || size.height <= 0f) return@drawBehind
            val r = blurRadius.toPx()
            val pad = ceil(r * 2f)
            val cm = ColorMatrix().apply { setSaturation(saturation) }
            blurLayer.renderEffect = RenderEffect.createChainEffect(
                RenderEffect.createColorFilterEffect(ColorMatrixColorFilter(cm)),
                RenderEffect.createBlurEffect(r, r, Shader.TileMode.CLAMP),
            ).asComposeRenderEffect()
            val rel = pos[0] - backdrop.origin
            // 多錄一圈 pad，模糊在邊緣才取得到外面的顏色，不會在玻璃邊上淡成透明
            blurLayer.record(IntSize((size.width + pad * 2).toInt(), (size.height + pad * 2).toInt())) {
                translate(-rel.x + pad, -rel.y + pad) { drawLayer(backdrop.layer) }
            }
            val clipShape: Path? = if (shape == RectangleShape) null
                else Path().apply { addOutline(shape.createOutline(size, layoutDirection, this@drawBehind)) }
            val draw = {
                if (underlay != null) drawRect(underlay)
                translate(-pad, -pad) { drawLayer(blurLayer) }
            }
            if (clipShape == null) clipRect { draw() } else clipPath(clipShape) { draw() }
        }
}

/**
 * 內容延伸到玻璃導覽列「後面」時，導覽列蓋住的高度。可捲動清單把它加進 contentPadding 底部，
 * 最後一項才捲得到導覽列上方。沒有延伸時是 0。
 */
val LocalBottomOverlayInset = compositionLocalOf { 0.dp }
