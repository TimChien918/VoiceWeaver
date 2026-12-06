package com.speakmylife.app.ai

/** 文字的語言（中／英／日／韓）。演示旁白估語速、試聽句挑選用。 */
enum class VoiceLang(val tag: String, val ttsLang: String, val displayName: String) {
    ZH("_ZH", "zh", "中文"),
    EN("_EN", "en", "English"),
    JA("_JA", "ja", "日本語"),
    KO("_KO", "ko", "한국어")
}

object TextLanguage {
    /** 從文字字元偵測語言：諺文→韓、假名→日、CJK 漢字→中、其餘→英。 */
    fun detect(text: String): VoiceLang {
        var hangul = 0; var kana = 0; var han = 0; var latin = 0
        for (c in text) {
            val cp = c.code
            when {
                cp in 0xAC00..0xD7A3 || cp in 0x1100..0x11FF -> hangul++          // 諺文
                cp in 0x3040..0x309F || cp in 0x30A0..0x30FF -> kana++            // 平/片假名
                cp in 0x4E00..0x9FFF -> han++                                     // CJK 漢字
                c in 'A'..'Z' || c in 'a'..'z' -> latin++
            }
        }
        return when {
            hangul > 0 -> VoiceLang.KO
            kana > 0 -> VoiceLang.JA
            han > 0 -> VoiceLang.ZH
            latin > 0 -> VoiceLang.EN
            else -> VoiceLang.ZH
        }
    }
}
