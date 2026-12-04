package com.speakmylife.app.ui.theme

import androidx.compose.ui.graphics.Color

val Purple80 = Color(0xFFD0BCFF)
val PurpleGrey80 = Color(0xFFCCC2DC)
val Pink80 = Color(0xFFEFB8C8)

val Purple40 = Color(0xFF6650a4)
val PurpleGrey40 = Color(0xFF625b71)
val Pink40 = Color(0xFF7D5260)

// 語織者 共用配色（三個 Screen 原本各自重複定義，集中至此）
val VWDarkBg       = Color(0xFF0F172A)
val VWSurface      = Color(0xFF1E293B)
val VWNeonCyan     = Color(0xFF06B6D4)
val VWNeonGreen    = Color(0xFF10B981)
val VWAuraAmber    = Color(0xFFF59E0B)
val VWDangerRose   = Color(0xFFF43F5E)
val VWTextLight    = Color(0xFFF1F5F9)
val VWTextMuted    = Color(0xFF94A3B8)

// ─── 語織者 VoiceWeaver 品牌色（1.7.0「晶透」）───
// 與網頁版 css/glass.css 的晶透 token 同色：花園青綠為主色、暖琥珀為重點色，
// 淺色是暖白底＋深炭灰字，深色是 OLED 純黑＋柔白字。常數名沿用舊名（Forest/Thread…），
// 這樣 HomeConsole、LiquidGlass 等既有引用不必逐一改名，換值就一起換成晶透。
val BrandForest     = Color(0xFF2A7672)   // 主色：花園青綠（--accent）
val BrandForestDeep = Color(0xFF205A61)   // 青綠壓暗：淺色主題的強調文字／按壓態（--accent-ink）
val BrandThread     = Color(0xFFF2B75A)   // 暖琥珀（深色主題的 --cta）
val BrandThreadDeep = Color(0xFF9A5A12)   // 琥珀壓暗：淺底上仍有 4.5:1 的「琥珀字」（--cta-ink）
val BrandPaper      = Color(0xFFF7F5F0)   // 淺色底：暖白（--bg）
val BrandCard       = Color(0xFFFDFCFA)   // 淺色卡片（--card）
val BrandForestDark = Color(0xFF1C444C)   // 問候卡漸層的深端（--hero-b）
val BrandGold       = Color(0xFFEFB04C)   // 填色用暖琥珀（--cta）：主要 CTA 的底色
val BrandGoldInk    = Color(0xFF3A2810)   // 琥珀按鈕上的字（--on-cta）
val BrandNight      = Color(0xFF000000)   // 深色底：OLED 純黑（--bg dark）
