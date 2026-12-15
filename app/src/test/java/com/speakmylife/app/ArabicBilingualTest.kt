package com.speakmylife.app

import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.runtime.CompositionLocalProvider
import androidx.compose.ui.Modifier
import androidx.compose.ui.test.junit4.createComposeRule
import androidx.compose.ui.test.onNodeWithText
import androidx.compose.ui.test.onRoot
import androidx.compose.ui.unit.dp
import androidx.test.core.app.ApplicationProvider
import com.github.takahirom.roborazzi.RobolectricDeviceQualifiers
import com.github.takahirom.roborazzi.captureRoboImage
import com.speakmylife.app.data.AppLanguage
import com.speakmylife.app.ui.I18n
import com.speakmylife.app.ui.LocaleProvider
import com.speakmylife.app.ui.HomeFeatureGrid
import com.speakmylife.app.ui.HomeHeroCard
import com.speakmylife.app.ui.bilingual.Bilingual
import com.speakmylife.app.ui.bilingual.BilingualConfig
import com.speakmylife.app.ui.bilingual.LocalBilingual
import com.speakmylife.app.ui.theme.BrandDayPalette
import com.speakmylife.app.ui.theme.MyApplicationTheme
import org.junit.After
import org.junit.Assert.assertEquals
import org.junit.Assert.assertNull
import org.junit.Assert.assertTrue
import org.junit.Rule
import org.junit.Test
import org.junit.runner.RunWith
import org.robolectric.RobolectricTestRunner
import org.robolectric.annotation.Config
import org.robolectric.annotation.GraphicsMode

@RunWith(RobolectricTestRunner::class)
@GraphicsMode(GraphicsMode.Mode.NATIVE)
@Config(qualifiers = RobolectricDeviceQualifiers.Pixel8, sdk = [36])
class ArabicBilingualTest {

    @get:Rule val compose = createComposeRule()

    @After fun reset() { I18n.lang = AppLanguage.ZhTW }

    @Test
    fun `阿拉伯文介面有譯文、查無時退英文`() {
        assertEquals("العرض ثنائي اللغة", I18n.trIn("雙語同步顯示", AppLanguage.Ar))
        I18n.lang = AppLanguage.Ar
        assertTrue(I18n.matchesInterfaceScript(I18n.tr("完成")))
        assertEquals("zzz 不存在的鍵", I18n.tr("zzz 不存在的鍵"))
    }

    @Test
    fun `雙語反查：主語言字串對回副語言`() {
        Bilingual.init(ApplicationProvider.getApplicationContext())
        // 正式畫面的反查表在背景建，測試先同步建好，免得第一次查到空表
        Bilingual.buildNow(AppLanguage.Ar, AppLanguage.ZhTW)
        Bilingual.buildNow(AppLanguage.ZhTW, AppLanguage.En)
        val cfg = BilingualConfig(AppLanguage.Ar, AppLanguage.ZhTW)
        assertEquals("完成", Bilingual.secondaryFor(I18n.trIn("完成", AppLanguage.Ar), cfg))
        val en = BilingualConfig(AppLanguage.ZhTW, AppLanguage.En)
        assertEquals("Done", Bilingual.secondaryFor("完成", en))
        // 關閉、或主副相同時不顯示
        assertNull(Bilingual.secondaryFor("完成", BilingualConfig(AppLanguage.ZhTW, null)))
        assertNull(Bilingual.secondaryFor("完成", BilingualConfig(AppLanguage.ZhTW, AppLanguage.ZhTW)))
        // 使用者自己輸入的字查不到 → 只顯示一行
        assertNull(Bilingual.secondaryFor("我想吃牛肉麵加辣", en))
    }

    @Test
    fun `背景建表：第一次先回空、建好後查得到`() {
        Bilingual.init(ApplicationProvider.getApplicationContext())
        // 用其他測試沒建過的語言組合，才會真的走背景建表
        val cfg = BilingualConfig(AppLanguage.Ja, AppLanguage.ZhTW)
        val primary = I18n.trIn("完成", AppLanguage.Ja)
        Bilingual.prewarm(cfg.primary, cfg.secondary)
        val deadline = System.currentTimeMillis() + 10_000
        var sub: String? = null
        while (System.currentTimeMillis() < deadline) {
            sub = Bilingual.secondaryFor(primary, cfg)
            if (sub != null) break
            Thread.sleep(50)
        }
        assertEquals("完成", sub)
    }

    @Test
    fun `首頁_阿拉伯文主語言_中文副語言_截圖`() {
        Bilingual.init(ApplicationProvider.getApplicationContext())
        Bilingual.buildNow(AppLanguage.Ar, AppLanguage.ZhTW)
        compose.setContent {
            MyApplicationTheme {
                LocaleProvider(language = AppLanguage.Ar) {
                    CompositionLocalProvider(LocalBilingual provides BilingualConfig(AppLanguage.Ar, AppLanguage.ZhTW)) {
                        Column(Modifier.verticalScroll(rememberScrollState()).padding(12.dp)) {
                            HomeHeroCard(palette = BrandDayPalette, onStartSpeaking = {})
                            HomeFeatureGrid(palette = BrandDayPalette, onFeature = {})
                        }
                    }
                }
            }
        }
        compose.onNodeWithText("雲端同步").assertExists()
        compose.onRoot().captureRoboImage(filePath = "src/test/screenshots/home_ar_bilingual.png")
    }
}
