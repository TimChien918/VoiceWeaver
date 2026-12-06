package com.speakmylife.app.ui

import android.content.Context
import android.content.Intent
import android.net.Uri
import android.provider.DocumentsContract
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.*
import androidx.compose.material3.*
import com.speakmylife.app.ui.bilingual.Text
import androidx.compose.runtime.*
import androidx.compose.ui.focus.onFocusChanged
import kotlinx.coroutines.launch
import kotlinx.coroutines.delay
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.speakmylife.app.R
import com.speakmylife.app.ai.DeviceMetricSample
import com.speakmylife.app.ai.DeviceTier
import com.speakmylife.app.ai.ModelDownloadState
import com.speakmylife.app.ai.ModelProbeState
import com.speakmylife.app.ai.SpeakMyLifeViewModel
import com.speakmylife.app.data.AppLanguage
import com.speakmylife.app.data.AppSettings
import com.speakmylife.app.data.DarkMode
import com.speakmylife.app.data.CloudProvider
import com.speakmylife.app.data.EyeControlMode
import com.speakmylife.app.data.PowerMode
import com.speakmylife.app.ui.theme.LocalAppPalette
import com.speakmylife.app.data.MAX_FONT_SCALE
import com.speakmylife.app.data.MIN_FONT_SCALE
import com.speakmylife.app.ui.theme.iosReadable
import coil.compose.AsyncImage
import com.google.accompanist.permissions.ExperimentalPermissionsApi
import com.google.accompanist.permissions.isGranted
import com.google.accompanist.permissions.rememberPermissionState
import java.io.File

/**
 * App 全域設定分頁（底部 4th tab）。
 * 區塊：外觀（晶透：深淺色＋毛玻璃）/ 耗能模式 / 介面語言 / 朗讀語速 / 字體大小 / 其他。
 * 所有變更立即寫入 DataStore；主題、語言、語速立即生效（語言透過 LocaleProvider）。
 */
@OptIn(ExperimentalMaterial3Api::class, ExperimentalPermissionsApi::class)
@Composable
fun SettingsScreen(
    viewModel: SpeakMyLifeViewModel,
    onAdvanced: () -> Unit = {},
    onStartCalibration: () -> Unit = {},
    /** 開啟「教一個聲音」（聲學樣板登錄）。 */
    onTeachSound: () -> Unit = {},
    /** 開啟「一鍵自動演示 ＋ 螢幕錄影」的挑選面板（做報告用）。 */
    onOpenDemo: () -> Unit = {}
) {
    val settings by viewModel.settings.collectAsState()
    val deviceRam by viewModel.deviceRam.collectAsState()
    val deviceTier by viewModel.deviceTier.collectAsState()
    var pendingEyeEnable by remember { mutableStateOf(false) }
    val cameraPerm = rememberPermissionState(android.Manifest.permission.CAMERA)
    // 等權限授予後才真正啟動眼控（避免先啟動後權限尚未授予的競爭）
    LaunchedEffect(cameraPerm.status.isGranted) {
        if (cameraPerm.status.isGranted && pendingEyeEnable) {
            viewModel.setEyeControlEnabled(true)
            pendingEyeEnable = false
        }
    }
    val modelDownloadState by viewModel.modelDownloadState.collectAsState()
    val ttsSynthesisStatus by viewModel.ttsSynthesisStatus.collectAsState()
    val p = LocalAppPalette.current
    val context = LocalContext.current
    val backgroundPicker = rememberLauncherForActivityResult(
        contract = ActivityResultContracts.OpenDocument()
    ) { uri ->
        if (uri != null) {
            runCatching {
                context.contentResolver.takePersistableUriPermission(
                    uri,
                    Intent.FLAG_GRANT_READ_URI_PERMISSION
                )
            }
            viewModel.setCustomBackgroundUri(uri.toString())
        }
    }

    // 雲端同步（Firebase）：Google 登入 launcher + 狀態
    val cloudUser by viewModel.cloudUser.collectAsState()
    val cloudEmail by viewModel.cloudEmail.collectAsState()
    val cloudUserPhoto by viewModel.cloudUserPhoto.collectAsState()
    val cloudStatus by viewModel.cloudStatus.collectAsState()
    val googleLauncher = rememberLauncherForActivityResult(
        contract = ActivityResultContracts.StartActivityForResult()
    ) { res ->
        runCatching {
            val acct = com.google.android.gms.auth.api.signin.GoogleSignIn
                .getSignedInAccountFromIntent(res.data)
                .getResult(com.google.android.gms.common.api.ApiException::class.java)
            viewModel.cloudSignInWithGoogle(acct.idToken)
        }.onFailure { e ->
            val code = (e as? com.google.android.gms.common.api.ApiException)?.statusCode
            viewModel.cloudSignInWithGoogle(null, code)
        }
    }

    // API 金鑰管理浮動視窗
    var showApiKeys by remember { mutableStateOf(false) }
    if (showApiKeys) {
        ApiKeysPanel(viewModel = viewModel, onDismiss = { showApiKeys = false })
    }
    // 進階設定浮動視窗（緊急聯絡人 / 住家 / 清歷史 / 重置 / 匯入語料庫）
    var showExtended by remember { mutableStateOf(false) }
    if (showExtended) {
        FloatingPanel(title = I18n.tr("進階設定"), icon = Icons.Default.Tune, onDismiss = { showExtended = false }, scrollable = false) {
            com.speakmylife.app.ui.settings.ExtendedSettingsScreen(
                settingsRepo = viewModel.settingsRepository,
                onClearAllHistory = { viewModel.clearAllHistory() },
                onImportCorpus = { items -> viewModel.appendCorpus(items) },
                onUseCurrentGpsAsHome = { viewModel.useCurrentGpsAsHome() },
                embedded = true
            )
        }
    }
    // 診斷日誌：出問題時唯一的現場紀錄。刻意不藏在「輕度模式」後面——
    // 照護者回報問題時要能自己匯出，不該需要我們教他改設定或接電腦。
    var showDiagnostics by remember { mutableStateOf(false) }
    if (showDiagnostics) {
        FloatingPanel(
            title = I18n.tr("診斷日誌"), icon = Icons.Default.BugReport,
            onDismiss = { showDiagnostics = false }
        ) {
            DiagnosticLogPanel(p = p)
        }
    }
    // 使用模式（嚴重程度）子頁
    var showSeverity by remember { mutableStateOf(false) }
    if (showSeverity) {
        FloatingPanel(title = I18n.tr("使用模式"), icon = Icons.Default.Accessibility, onDismiss = { showSeverity = false }) {
            Section(title = I18n.tr("依嚴重程度"), icon = Icons.Default.Accessibility, p = p.iosReadable) {
                Column(verticalArrangement = Arrangement.spacedBy(6.dp)) {
                    com.speakmylife.app.data.SeverityMode.values().forEach { m ->
                        ChoiceRow(
                            label = I18n.tr(m.displayName),
                            sub = I18n.tr(m.description),
                            selected = settings.severityMode == m,
                            onClick = { viewModel.setSeverityMode(m) },
                            p = p.iosReadable,
                            icon = Icons.Filled.Accessible, iconTint = IosCategory.Blue
                        )
                    }
                }
            }
        }
    }
    // 外觀（佈景主題 + 自訂背景）子頁
    var showAppearance by remember { mutableStateOf(false) }
    if (showAppearance) {
        FloatingPanel(title = I18n.tr("外觀"), icon = Icons.Default.Palette, onDismiss = { showAppearance = false }) {
            AppearanceSettingsPanel(
                settings = settings,
                onDarkModeChange = { viewModel.setDarkMode(it) },
                onGlassChange = { viewModel.setGlass(it) },
                onPickBackground = { backgroundPicker.launch(arrayOf("image/*")) },
                onClearBackground = { viewModel.setCustomBackgroundUri("") },
                p = p.iosReadable
            )
        }
    }
    // 效能與硬體（耗能模式 + RAM/模型偵測 + AI 推理來源）子頁
    var showPerformance by remember { mutableStateOf(false) }
    if (showPerformance) {
        FloatingPanel(title = I18n.tr("效能與硬體"), icon = Icons.Default.Memory, onDismiss = { showPerformance = false }) {
            PerformanceSettingsPanel(
                settings = settings,
                onPowerModeChange = { viewModel.setPowerMode(it) },
                deviceRam = deviceRam,
                deviceTier = deviceTier,
                modelDownloadState = modelDownloadState,
                onDownloadDefault = { viewModel.startModelDownload() },
                onCancelDownload = { viewModel.cancelModelDownload() },
                onCloudProviderChange = { viewModel.setCloudProvider(it) },
                p = p.iosReadable
            )
        }
    }
    // 顯示與朗讀（語言 + 語速 + 字體大小）子頁
    var showDisplay by remember { mutableStateOf(false) }
    if (showDisplay) {
        FloatingPanel(title = I18n.tr("顯示與朗讀"), icon = Icons.Default.RecordVoiceOver, onDismiss = { showDisplay = false }) {
            DisplaySettingsPanel(
                settings = settings,
                onLanguageChange = { viewModel.setLanguage(it) },
                onBilingualChange = { viewModel.setBilingualEnabled(it) },
                onSecondaryLanguageChange = { viewModel.setSecondaryLanguage(it) },
                onTtsRateChange = { viewModel.setTtsRate(it) },
                onFontScaleChange = { viewModel.setFontScale(it) },
                p = p.iosReadable
            )
        }
    }
    // 無障礙輔助功能（頭控 + AAC 確認卡）子頁
    var showAccessibility by remember { mutableStateOf(false) }
    if (showAccessibility) {
        FloatingPanel(title = I18n.tr("無障礙輔助功能"), icon = Icons.Default.Accessibility, onDismiss = { showAccessibility = false }) {
            AccessibilitySettingsPanel(
                settings = settings,
                eyeControlEnabled = settings.eyeControlEnabled,
                onEyeControlToggle = { on ->
                    if (on && !cameraPerm.status.isGranted) {
                        pendingEyeEnable = true
                        cameraPerm.launchPermissionRequest()
                    } else {
                        pendingEyeEnable = false
                        viewModel.setEyeControlEnabled(on)
                    }
                },
                onEyeControlModeChange = { viewModel.setEyeControlMode(it) },
                onStartCalibration = onStartCalibration,
                onAacIntentConfirmChange = { viewModel.setAacIntentConfirmEnabled(it) },
                onAacIntentImageChange = { viewModel.setAacIntentImageEnabled(it) },
                p = p.iosReadable
            )
        }
    }

    val isLightTheme = (p.darkBg.red * 0.299f + p.darkBg.green * 0.587f + p.darkBg.blue * 0.114f) > 0.5f
    val iosScheme = if (isLightTheme) IosLightScheme else IosDarkScheme
    Scaffold(
        contentWindowInsets = WindowInsets(0),
        topBar = {
            TopAppBar(
                title = {
                    Text(
                        stringResource(R.string.title_settings),
                        // TopAppBar 固定 64dp 高，22sp 在 3 倍字級下會被切成一團黑塊。
                        fontSize = com.speakmylife.app.ui.theme.chromeSp(22f),
                        fontWeight = FontWeight.Bold, color = iosScheme.label,
                        maxLines = 1,
                    )
                },
                actions = {
                    AccountAvatarButton(
                        cloudUser = cloudUser,
                        cloudEmail = cloudEmail,
                        cloudUserPhoto = cloudUserPhoto,
                        cloudStatus = cloudStatus,
                        onSignInGoogle = { googleLauncher.launch(com.speakmylife.app.ai.CloudSync.googleClient(context).signInIntent) },
                        onSignInAnon = { viewModel.cloudSignInAnon() },
                        onSignOut = { viewModel.cloudSignOut() }
                    )
                },
                colors = TopAppBarDefaults.topAppBarColors(containerColor = iosScheme.bg)
            )
        },
        containerColor = iosScheme.bg
    ) { innerPadding ->
        LazyColumn(
            modifier = Modifier.fillMaxSize().padding(innerPadding).padding(horizontal = 16.dp),
            verticalArrangement = Arrangement.spacedBy(22.dp)
        ) {
            item { Spacer(Modifier.height(4.dp)) }

            // 無障礙嚴重程度分級（醫師臨床建議）：中度/重度會隱藏複雜設定並套用大字體/識字卡預設。
            // 收成單一導覽列（跟「外觀」同樣式）：右邊直接顯示目前選的模式，點進去才展開三個選項。
            item {
                Section(title = I18n.tr("使用模式"), icon = Icons.Default.Accessibility, p = p) {
                    AdvancedEntryRow(
                        label = I18n.tr("嚴重程度"),
                        value = I18n.tr(settings.severityMode.displayName),
                        onClick = { showSeverity = true }, p = p,
                        icon = Icons.Filled.Accessible, iconTint = IosCategory.Blue
                    )
                }
            }

            // 「教一個聲音」放在頂層而不是收進子頁：這是重度失語症使用者最需要、
            // 也最需要照顧者代為設定的功能。埋在三層之下等於沒有。
            item {
                Section(title = I18n.tr("我的專屬發音"), icon = Icons.Default.RecordVoiceOver, p = p) {
                    // value 是給「輕度」這種短值用的（右對齊、17sp、不換行）。
                    // 塞一整句說明進去會把 label 擠掉——說明放在 Section 的
                    // footer 或子畫面裡，不要放這裡。
                    AdvancedEntryRow(
                        label = I18n.tr("設定觸發詞與句子"),
                        onClick = onTeachSound, p = p,
                        icon = Icons.Filled.Mic, iconTint = IosCategory.Green
                    )
                }
            }

            // 自動演示：一鍵把主要功能走一遍並錄影，做報告／簡報用。
            // 標題與內容刻意是英文——錄出來的影片旁白與字幕都是英文，
            // 入口跟著英文才不會一半中文一半英文。
            item {
                Section(title = I18n.tr("功能介紹"), icon = Icons.Default.Movie, p = p) {
                    AdvancedEntryRow(
                        label = I18n.tr("功能介紹與螢幕錄影"),
                        onClick = onOpenDemo, p = p,
                        icon = Icons.Filled.Movie, iconTint = IosCategory.Blue
                    )
                }
            }

            // 雲端帳號狀態／登入登出已搬到右上角頭像選單（Chrome 風），不再佔頂層一張卡。

            // 中度/重度模式隱藏「患者用不到」的複雜設定。
            //
            // **但照顧者要設定的東西不能一起藏。** 嚴重程度講的是患者的溝通介面要多簡單，
            // 而 API 金鑰、角色語音這些是照顧者在幫他設定的。舊版把它們一起藏起來，
            // 結果是照顧者得先把模式切回輕度才找得到入口——而切回重度會連帶
            // 重設字級與識字卡模式，等於每設定一次就把患者的畫面翻一次。
            // 使用者的原話：「手機為什麼沒有 API 管理」。
            val showComplex = settings.severityMode == com.speakmylife.app.data.SeverityMode.Mild

            // 一般：外觀／效能與硬體／顯示與朗讀／無障礙輔助功能，都收進子頁，頂層只留導覽列
            item {
                Section(title = I18n.tr("一般"), icon = Icons.Default.Tune, p = p) {
                    AdvancedEntryRow(
                        label = I18n.tr("外觀"), onClick = { showAppearance = true }, p = p,
                        icon = Icons.Filled.Palette, iconTint = IosCategory.Purple
                    )
                    AdvancedEntryRow(
                        label = I18n.tr("效能與硬體"), onClick = { showPerformance = true }, p = p,
                        icon = Icons.Filled.Bolt, iconTint = IosCategory.Green
                    )
                    AdvancedEntryRow(
                        label = I18n.tr("顯示與朗讀"), onClick = { showDisplay = true }, p = p,
                        icon = Icons.Filled.RecordVoiceOver, iconTint = IosCategory.Teal
                    )
                    AdvancedEntryRow(
                        label = I18n.tr("無障礙輔助功能"), onClick = { showAccessibility = true }, p = p,
                        icon = Icons.Filled.Accessible, iconTint = IosCategory.Blue
                    )
                    // 照顧者設定：不分嚴重程度都要進得去（見上方 showComplex 的說明）
                    AdvancedEntryRow(
                        label = I18n.tr("API 金鑰管理"), onClick = { showApiKeys = true }, p = p,
                        icon = Icons.Filled.VpnKey, iconTint = IosCategory.Gray
                    )
                    if (showComplex) {
                        AdvancedEntryRow(
                            label = I18n.tr("進階設定"), onClick = { showExtended = true }, p = p,
                            icon = Icons.Filled.Settings, iconTint = IosCategory.Gray
                        )
                    }
                    AdvancedEntryRow(
                        label = I18n.tr("診斷日誌"), onClick = { showDiagnostics = true }, p = p,
                        icon = Icons.Filled.BugReport, iconTint = IosCategory.Orange
                    )
                }
            }

            // 其他：只留最常用的兩個開關，其餘搬進「一般」子頁
            item {
                Section(title = stringResource(R.string.section_other), icon = Icons.Default.Tune, p = p) {
                    IosToggleRow(
                        title = stringResource(R.string.other_autosave_label),
                        sub = stringResource(R.string.other_autosave_sub),
                        checked = settings.autoSaveRehab,
                        onChange = { viewModel.setAutoSaveRehab(it) },
                        icon = Icons.Filled.SaveAlt, iconTint = IosCategory.Gray
                    )
                    IosToggleRow(
                        title = I18n.tr("本地端 AI 安全清理"),
                        sub = I18n.tr("推理後自動清除快取與暫存。"),
                        checked = settings.autoLocalAiCleanup,
                        onChange = { viewModel.setAutoLocalAiCleanup(it) },
                        icon = Icons.Filled.AutoFixHigh, iconTint = IosCategory.Gray
                    )
                }
            }

            item { Spacer(Modifier.height(24.dp)) }
        }
    }
}

// ─── string res 對應 helper ───

private fun powerLabelRes(m: PowerMode) = when (m) {
    PowerMode.Saver       -> R.string.power_saver
    PowerMode.Balanced    -> R.string.power_balanced
    PowerMode.Performance -> R.string.power_performance
}
private fun powerDescRes(m: PowerMode) = when (m) {
    PowerMode.Saver       -> R.string.power_desc_saver
    PowerMode.Balanced    -> R.string.power_desc_balanced
    PowerMode.Performance -> R.string.power_desc_performance
}
private fun langLabelRes(l: AppLanguage) = when (l) {
    AppLanguage.ZhTW -> R.string.lang_zh_tw
    AppLanguage.En   -> R.string.lang_en
    AppLanguage.Ja   -> R.string.lang_ja
    AppLanguage.Ko   -> R.string.lang_ko
    AppLanguage.Ar   -> R.string.lang_ar
}
private fun cloudLabelRes(p: CloudProvider) = when (p) {
    CloudProvider.Auto       -> R.string.cloud_auto
    CloudProvider.LocalOnly  -> R.string.cloud_local_only
    CloudProvider.Groq       -> R.string.cloud_groq
    CloudProvider.OpenRouter -> R.string.cloud_openrouter
    CloudProvider.Cohere     -> R.string.cloud_cohere
}
private fun cloudDescRes(p: CloudProvider) = when (p) {
    CloudProvider.Auto       -> R.string.cloud_desc_auto
    CloudProvider.LocalOnly  -> R.string.cloud_desc_local_only
    CloudProvider.Groq       -> R.string.cloud_desc_groq
    CloudProvider.OpenRouter -> R.string.cloud_desc_openrouter
    CloudProvider.Cohere     -> R.string.cloud_desc_cohere
}

@Composable
private fun FontPresetChip(
    label: String,
    currentScale: Float,
    targetScale: Float,
    onClick: () -> Unit,
    modifier: Modifier,
    p: com.speakmylife.app.ui.theme.AppPalette
) {
    val selected = kotlin.math.abs(currentScale - targetScale) < 0.05f
    FilterChip(
        selected = selected,
        onClick = onClick,
        label = { Text(label, fontSize = 11.sp, maxLines = 1) },
        leadingIcon = {
            Icon(Icons.Default.FormatSize, null, modifier = Modifier.size(14.dp))
        },
        colors = FilterChipDefaults.filterChipColors(
            selectedContainerColor = currentIosScheme().blue.copy(alpha = 0.16f),
            selectedLabelColor = currentIosScheme().blue,
            selectedLeadingIconColor = currentIosScheme().blue,
            labelColor = currentIosScheme().secondary,
            iconColor = currentIosScheme().secondary
        ),
        border = FilterChipDefaults.filterChipBorder(
            enabled = true,
            selected = selected,
            borderColor = currentIosScheme().separator,
            selectedBorderColor = Color.Transparent
        ),
        modifier = modifier.heightIn(min = 36.dp)
    )
}

/**
 * 「外觀」子頁（1.7.0 晶透）：只有深淺色與毛玻璃開關兩件事，加上自訂背景圖片。
 * 不再讓使用者選「風格」——全 App 一種外觀，青綠＋暖琥珀。從頂層「一般」卡片的 chevron 進入。
 */
@Composable
private fun AppearanceSettingsPanel(
    settings: AppSettings,
    onDarkModeChange: (DarkMode) -> Unit,
    onGlassChange: (Boolean) -> Unit,
    onPickBackground: () -> Unit,
    onClearBackground: () -> Unit,
    p: com.speakmylife.app.ui.theme.AppPalette
) {
    val iosC = currentIosScheme()
    Section(title = I18n.tr("深淺色"), icon = Icons.Default.Contrast, p = p) {
        Column(verticalArrangement = Arrangement.spacedBy(6.dp)) {
            DarkMode.values().forEach { m ->
                ChoiceRow(
                    label = I18n.tr(m.displayName),
                    sub = when (m) {
                        DarkMode.System -> I18n.tr("白天淺色、夜裡深色，跟手機設定走")
                        DarkMode.Light -> I18n.tr("暖白底、深灰字")
                        DarkMode.Dark -> I18n.tr("純黑底、柔白字，夜裡不刺眼")
                    },
                    selected = settings.darkMode == m,
                    onClick = { onDarkModeChange(m) },
                    p = p,
                    icon = when (m) {
                        DarkMode.System -> Icons.Filled.BrightnessAuto
                        DarkMode.Light -> Icons.Filled.LightMode
                        DarkMode.Dark -> Icons.Filled.DarkMode
                    },
                    iconTint = IosCategory.Teal
                )
            }
        }
    }
    Section(title = I18n.tr("毛玻璃"), icon = Icons.Default.BlurOn, p = p) {
        Column(verticalArrangement = Arrangement.spacedBy(6.dp)) {
            ChoiceRow(
                label = I18n.tr("使用毛玻璃"),
                sub = I18n.tr("標題列、導覽列與對話框半透明，後面透出柔和的光"),
                selected = settings.glass,
                onClick = { onGlassChange(true) },
                p = p,
                icon = Icons.Filled.BlurOn, iconTint = IosCategory.Teal
            )
            ChoiceRow(
                label = I18n.tr("不用毛玻璃"),
                sub = I18n.tr("全部改成實色，字最清楚"),
                selected = !settings.glass,
                onClick = { onGlassChange(false) },
                p = p,
                icon = Icons.Filled.CropSquare, iconTint = IosCategory.Gray
            )
        }
        if (settings.highContrast) {
            Text(I18n.tr("高對比模式開啟時，一律使用實色。"), fontSize = 13.sp, color = currentIosScheme().secondary,
                modifier = Modifier.padding(top = 6.dp))
        }
    }
    Section(title = I18n.tr("自訂背景"), icon = Icons.Default.Image, p = p) {
        if (settings.customBackgroundUri.isNotBlank()) {
            AsyncImage(
                model = settings.customBackgroundUri,
                contentDescription = I18n.tr("自訂背景預覽"),
                contentScale = ContentScale.Crop,
                modifier = Modifier
                    .fillMaxWidth()
                    .height(150.dp)
                    .clip(RoundedCornerShape(10.dp))
            )
            Spacer(Modifier.height(10.dp))
        } else {
            Box(
                modifier = Modifier
                    .fillMaxWidth()
                    .height(96.dp)
                    .clip(RoundedCornerShape(10.dp))
                    .background(iosC.bg),
                contentAlignment = Alignment.Center
            ) {
                Text(I18n.tr("尚未設定背景"), fontSize = 13.sp, color = iosC.secondary)
            }
            Spacer(Modifier.height(10.dp))
        }
        Button(
            onClick = onPickBackground,
            colors = ButtonDefaults.buttonColors(containerColor = iosC.blue),
            shape = RoundedCornerShape(10.dp),
            elevation = ButtonDefaults.buttonElevation(0.dp, 0.dp, 0.dp),
            modifier = Modifier.fillMaxWidth()
        ) {
            Text(I18n.tr("選擇背景"), fontSize = 15.sp, fontWeight = FontWeight.Medium)
        }
        if (settings.customBackgroundUri.isNotBlank()) {
            IosTextActionRow(
                label = I18n.tr("刪除背景"),
                tint = iosC.red,
                onClick = onClearBackground
            )
        }
    }
}

/** 「效能與硬體」子頁：耗能模式 + RAM/模型偵測 + AI 推理來源。從頂層「一般」卡片的 chevron 進入。 */
@Composable
private fun PerformanceSettingsPanel(
    settings: AppSettings,
    onPowerModeChange: (PowerMode) -> Unit,
    deviceRam: Double,
    deviceTier: DeviceTier,
    modelDownloadState: ModelDownloadState,
    onDownloadDefault: () -> Unit,
    onCancelDownload: () -> Unit,
    onCloudProviderChange: (CloudProvider) -> Unit,
    p: com.speakmylife.app.ui.theme.AppPalette
) {
    Section(title = stringResource(R.string.section_power), icon = Icons.Default.BatteryChargingFull, p = p) {
        Column(verticalArrangement = Arrangement.spacedBy(6.dp)) {
            PowerMode.values().forEach { mode ->
                ChoiceRow(
                    label = stringResource(powerLabelRes(mode)),
                    sub = stringResource(powerDescRes(mode)),
                    selected = settings.powerMode == mode,
                    onClick = { onPowerModeChange(mode) },
                    p = p,
                    icon = Icons.Filled.BatteryChargingFull, iconTint = IosCategory.Green
                )
            }
        }
    }
    HardwareAllocationSection(
        deviceRam = deviceRam,
        deviceTier = deviceTier,
        modelDownloadState = modelDownloadState,
        onDownloadDefault = onDownloadDefault,
        onCancelDownload = onCancelDownload,
        p = p
    )
    Section(title = stringResource(R.string.section_ai_provider), icon = Icons.Default.CloudQueue, p = p) {
        Column(verticalArrangement = Arrangement.spacedBy(6.dp)) {
            // 只留總開關：Auto＝用雲端（多供應商在「API 金鑰管理 → 文字 LLM」設定，自動備援）、
            // LocalOnly＝只用手機本機 AI。個別供應商不再用單選，改由清單管理。
            listOf(CloudProvider.Auto, CloudProvider.LocalOnly).forEach { provider ->
                ChoiceRow(
                    label = stringResource(cloudLabelRes(provider)),
                    sub = stringResource(cloudDescRes(provider)),
                    selected = settings.cloudProvider == provider ||
                        (provider == CloudProvider.Auto && settings.cloudProvider !in listOf(CloudProvider.Auto, CloudProvider.LocalOnly)),
                    onClick = { onCloudProviderChange(provider) },
                    p = p,
                    icon = Icons.Filled.SmartToy, iconTint = IosCategory.Indigo
                )
            }
        }
        Spacer(Modifier.height(4.dp))
        Text(
            stringResource(R.string.cloud_note),
            fontSize = 10.sp, color = p.textMuted, lineHeight = 14.sp
        )
    }

}

/** 「顯示與朗讀」子頁：介面語言 + 朗讀語速 + 字體大小。從頂層「一般」卡片的 chevron 進入。 */
@Composable
private fun DisplaySettingsPanel(
    settings: AppSettings,
    onLanguageChange: (AppLanguage) -> Unit,
    onBilingualChange: (Boolean) -> Unit,
    onSecondaryLanguageChange: (AppLanguage) -> Unit,
    onTtsRateChange: (Float) -> Unit,
    onFontScaleChange: (Float) -> Unit,
    p: com.speakmylife.app.ui.theme.AppPalette
) {
    Section(title = stringResource(R.string.section_language), icon = Icons.Default.Language, p = p) {
        Column(verticalArrangement = Arrangement.spacedBy(6.dp)) {
            AppLanguage.values().forEach { lang ->
                ChoiceRow(
                    label = stringResource(langLabelRes(lang)),
                    sub = lang.tag,
                    selected = settings.language == lang,
                    onClick = { onLanguageChange(lang) },
                    p = p,
                    icon = Icons.Filled.Language, iconTint = IosCategory.Teal
                )
            }
        }
    }
    // 雙語同步顯示：主語言＝上面選的介面語言（大字），副語言小字顯示在下方。
    Section(title = I18n.tr("雙語同步顯示"), icon = Icons.Default.Language, p = p) {
        Column(verticalArrangement = Arrangement.spacedBy(6.dp)) {
            IosToggleRow(
                title = I18n.tr("雙語同步顯示"),
                sub = I18n.tr("主語言（大字）用上面的介面語言；副語言（小字）顯示在下方。"),
                checked = settings.bilingualEnabled,
                onChange = onBilingualChange,
                icon = Icons.Filled.Language, iconTint = IosCategory.Teal
            )
            if (settings.bilingualEnabled) {
                Text(I18n.tr("副語言（小字）"), fontSize = 13.sp, color = p.textMuted)
                AppLanguage.values().filter { it != settings.language }.forEach { lang ->
                    ChoiceRow(
                        label = stringResource(langLabelRes(lang)),
                        sub = lang.tag,
                        selected = settings.secondaryLanguage == lang,
                        onClick = { onSecondaryLanguageChange(lang) },
                        p = p,
                        icon = Icons.Filled.Language, iconTint = IosCategory.Teal
                    )
                }
            }
        }
    }
    Section(title = stringResource(R.string.section_tts_rate), icon = Icons.Default.RecordVoiceOver, p = p) {
        SliderRow(
            valueLabel = "%.2fx".format(settings.ttsRate),
            value = settings.ttsRate,
            valueRange = 0.5f..1.5f,
            steps = 9,
            onChange = onTtsRateChange,
            p = p
        )
        Row(modifier = Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.SpaceBetween) {
            Text(stringResource(R.string.tts_rate_slow), fontSize = 10.sp, color = p.textMuted)
            Text(stringResource(R.string.tts_rate_fast), fontSize = 10.sp, color = p.textMuted)
        }
    }
    Section(title = stringResource(R.string.section_font_size), icon = Icons.Default.FormatSize, p = p) {
        SliderRow(
            valueLabel = "%.1fx".format(settings.fontScale),
            value = settings.fontScale,
            valueRange = MIN_FONT_SCALE..MAX_FONT_SCALE,
            steps = 21,
            onChange = onFontScaleChange,
            p = p
        )
        Spacer(Modifier.height(8.dp))
        Row(horizontalArrangement = Arrangement.spacedBy(8.dp), modifier = Modifier.fillMaxWidth()) {
            FontPresetChip(I18n.tr("標準"), settings.fontScale, 1.0f, { onFontScaleChange(1.0f) }, Modifier.weight(1f), p)
            FontPresetChip(I18n.tr("大"), settings.fontScale, 1.4f, { onFontScaleChange(1.4f) }, Modifier.weight(1f), p)
            FontPresetChip(I18n.tr("特大"), settings.fontScale, 2.0f, { onFontScaleChange(2.0f) }, Modifier.weight(1f), p)
            FontPresetChip(I18n.tr("超大"), settings.fontScale, 3.0f, { onFontScaleChange(3.0f) }, Modifier.weight(1f), p)
        }
    }
}

/** 「無障礙輔助功能」子頁：鼻子頭控（含游標模式、校正）+ AAC 確認卡兩個開關。從頂層「一般」卡片的 chevron 進入。 */
@Composable
private fun AccessibilitySettingsPanel(
    settings: AppSettings,
    eyeControlEnabled: Boolean,
    onEyeControlToggle: (Boolean) -> Unit,
    onEyeControlModeChange: (EyeControlMode) -> Unit,
    onStartCalibration: () -> Unit,
    onAacIntentConfirmChange: (Boolean) -> Unit,
    onAacIntentImageChange: (Boolean) -> Unit,
    p: com.speakmylife.app.ui.theme.AppPalette
) {
    val iosC = currentIosScheme()
    Section(title = I18n.tr("鼻子頭控"), icon = Icons.Default.Accessibility, p = p) {
        IosToggleRow(
            title = I18n.tr("啟用鼻子頭控"),
            sub = I18n.tr("轉頭移動游標，停留即選取。"),
            checked = eyeControlEnabled,
            onChange = onEyeControlToggle,
            icon = Icons.Filled.Face, iconTint = IosCategory.Blue
        )
        if (eyeControlEnabled) {
            Column(verticalArrangement = Arrangement.spacedBy(6.dp)) {
                EyeControlMode.values().forEach { mode ->
                    ChoiceRow(
                        label = I18n.tr(mode.displayName),
                        sub = "",
                        selected = settings.eyeControlMode == mode,
                        onClick = { onEyeControlModeChange(mode) },
                        p = p,
                        icon = Icons.Filled.GpsFixed, iconTint = IosCategory.Blue
                    )
                }
            }
            Button(
                onClick = onStartCalibration,
                colors = ButtonDefaults.buttonColors(containerColor = iosC.blue),
                shape = RoundedCornerShape(10.dp),
                elevation = ButtonDefaults.buttonElevation(0.dp, 0.dp, 0.dp),
                modifier = Modifier.fillMaxWidth()
            ) {
                Text(I18n.tr("重新置中（頭部歸零）"), fontSize = 15.sp, fontWeight = FontWeight.Medium)
            }
        }
    }
    Section(title = I18n.tr("AAC 確認卡"), icon = Icons.Default.GraphicEq, p = p) {
        IosToggleRow(
            title = I18n.tr("意圖確認大圖卡"),
            sub = I18n.tr("組句後跳出大圖卡供確認。"),
            checked = settings.aacIntentConfirmEnabled,
            onChange = onAacIntentConfirmChange,
            icon = Icons.Filled.Layers, iconTint = IosCategory.Indigo
        )
        IosToggleRow(
            title = I18n.tr("AI 生成專屬圖"),
            sub = I18n.tr("需先在 API 金鑰管理設定生圖服務。"),
            checked = settings.aacIntentImageEnabled,
            onChange = onAacIntentImageChange,
            icon = Icons.Filled.PhotoLibrary, iconTint = IosCategory.Purple
        )
    }
}

@Composable
private fun HardwareAllocationSection(
    deviceRam: Double,
    deviceTier: DeviceTier,
    modelDownloadState: ModelDownloadState,
    onDownloadDefault: () -> Unit,
    onCancelDownload: () -> Unit,
    p: com.speakmylife.app.ui.theme.AppPalette
) {
    val iosC = currentIosScheme()
    Section(title = stringResource(R.string.main_sec_hardware), icon = Icons.Default.Memory, p = p) {
        IosCell(icon = Icons.Filled.Memory, iconTint = IosCategory.Teal) {
            Column(modifier = Modifier.weight(1f)) {
                Text(stringResource(R.string.main_ram_label), fontSize = 16.sp, color = iosC.label)
                Text(stringResource(R.string.main_ram_size, deviceRam), fontSize = 13.sp, color = iosC.secondary)
            }
            TierBadge(deviceTier, p)
        }

        Spacer(Modifier.height(10.dp))
        LinearProgressIndicator(
            progress = { (deviceRam / 16.0).toFloat().coerceIn(0.12f, 1f) },
            modifier = Modifier.fillMaxWidth().height(7.dp).clip(RoundedCornerShape(4.dp)),
            color = tierColor(deviceTier, p),
            trackColor = p.textMuted.copy(alpha = 0.18f)
        )

        Spacer(Modifier.height(10.dp))
        ModelStatusBlock(
            state = modelDownloadState,
            onDownloadDefault = onDownloadDefault,
            onCancel = onCancelDownload,
            p = p
        )
    }
}

@OptIn(androidx.compose.foundation.layout.ExperimentalLayoutApi::class)
@Composable
private fun TierBadge(tier: DeviceTier, p: com.speakmylife.app.ui.theme.AppPalette) {
    val color = tierColor(tier, p)
    Box(
        modifier = Modifier.clip(RoundedCornerShape(8.dp))
            .background(color.copy(alpha = 0.14f))
            .padding(horizontal = 10.dp, vertical = 6.dp)
    ) {
        Text(tier.name, color = color, fontSize = 11.sp, fontWeight = FontWeight.Bold)
    }
}

@Composable
private fun StatusRow(
    text: String,
    icon: androidx.compose.ui.graphics.vector.ImageVector,
    color: Color,
    p: com.speakmylife.app.ui.theme.AppPalette
) {
    Row(
        verticalAlignment = Alignment.CenterVertically,
        modifier = Modifier.fillMaxWidth().clip(RoundedCornerShape(10.dp))
            .background(color.copy(alpha = 0.12f))
            .padding(horizontal = 12.dp, vertical = 9.dp)
    ) {
        Icon(icon, null, tint = color, modifier = Modifier.size(15.dp))
        Spacer(Modifier.width(8.dp))
        Text(text, fontSize = 13.sp, color = color)
    }
}

@Composable
private fun ModelStatusBlock(
    state: ModelDownloadState,
    onDownloadDefault: () -> Unit,
    onCancel: () -> Unit,
    p: com.speakmylife.app.ui.theme.AppPalette
) {
    val iosC = currentIosScheme()
    when (state) {
        is ModelDownloadState.Downloading -> {
            Column(
                modifier = Modifier.fillMaxWidth().clip(RoundedCornerShape(10.dp))
                    .background(IosCategory.Orange.copy(alpha = 0.10f))
                    .padding(10.dp)
            ) {
                Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.SpaceBetween, modifier = Modifier.fillMaxWidth()) {
                    Text(stringResource(R.string.main_dl_downloading), fontSize = 11.sp, color = IosCategory.Orange, fontWeight = FontWeight.Bold)
                    Text("${state.progress}%", fontSize = 11.sp, color = IosCategory.Orange, fontWeight = FontWeight.Bold)
                }
                Spacer(Modifier.height(6.dp))
                LinearProgressIndicator(
                    progress = { state.progress / 100f },
                    modifier = Modifier.fillMaxWidth().height(5.dp).clip(RoundedCornerShape(3.dp)),
                    color = IosCategory.Orange,
                    trackColor = iosC.separator
                )
                if (state.totalMb > 0) {
                    Spacer(Modifier.height(4.dp))
                    Text("${state.downloadedMb} MB / ${state.totalMb} MB", fontSize = 10.sp, color = iosC.secondary)
                }
                Spacer(Modifier.height(8.dp))
                OutlinedButton(onClick = onCancel, modifier = Modifier.fillMaxWidth()) {
                    Text(stringResource(R.string.main_dl_cancel), fontSize = 11.sp, color = iosC.red)
                }
            }
        }
        is ModelDownloadState.Ready -> StatusRow(I18n.tr("本地 AI 模型已就緒"), Icons.Default.CheckCircle, iosC.green, p)
        is ModelDownloadState.Error -> {
            Column(
                modifier = Modifier.fillMaxWidth().clip(RoundedCornerShape(10.dp))
                    .background(iosC.red.copy(alpha = 0.10f))
                    .padding(10.dp)
            ) {
                Row(verticalAlignment = Alignment.CenterVertically) {
                    Icon(Icons.Default.ErrorOutline, null, tint = iosC.red, modifier = Modifier.size(15.dp))
                    Spacer(Modifier.width(6.dp))
                    Text(stringResource(R.string.main_dl_failed), fontSize = 11.sp, color = iosC.red, fontWeight = FontWeight.Bold)
                }
                Spacer(Modifier.height(4.dp))
                Text(state.message, fontSize = 10.sp, color = iosC.secondary, lineHeight = 14.sp)
                Spacer(Modifier.height(8.dp))
                Button(
                    onClick = onDownloadDefault,
                    colors = ButtonDefaults.buttonColors(containerColor = iosC.blue),
                    shape = RoundedCornerShape(10.dp),
                    elevation = ButtonDefaults.buttonElevation(0.dp, 0.dp, 0.dp),
                    modifier = Modifier.fillMaxWidth()
                ) {
                    Text(stringResource(R.string.main_dl_retry), fontSize = 12.sp, fontWeight = FontWeight.Medium)
                }
            }
        }
        is ModelDownloadState.NotAvailable -> {
            Column(
                modifier = Modifier.fillMaxWidth().clip(RoundedCornerShape(10.dp))
                    .background(iosC.green.copy(alpha = 0.10f))
                    .padding(10.dp)
            ) {
                Text(stringResource(R.string.main_rule_engine_running), fontSize = 11.sp, color = iosC.green, fontWeight = FontWeight.Bold)
                Spacer(Modifier.height(6.dp))
                Text(state.instructions, fontSize = 10.sp, color = iosC.secondary, lineHeight = 14.sp)
                Spacer(Modifier.height(8.dp))
                Button(
                    onClick = onDownloadDefault,
                    colors = ButtonDefaults.buttonColors(containerColor = iosC.blue),
                    shape = RoundedCornerShape(10.dp),
                    elevation = ButtonDefaults.buttonElevation(0.dp, 0.dp, 0.dp),
                    modifier = Modifier.fillMaxWidth()
                ) {
                    Icon(Icons.Default.Download, null, modifier = Modifier.size(15.dp))
                    Spacer(Modifier.width(6.dp))
                    Text(stringResource(R.string.main_dl_button), fontSize = 12.sp, fontWeight = FontWeight.Medium)
                }
            }
        }
        ModelDownloadState.Idle -> StatusRow(I18n.tr("尚未啟動模型載入"), Icons.Default.Info, p.textMuted, p)
    }
}

private fun tierColor(tier: DeviceTier, p: com.speakmylife.app.ui.theme.AppPalette) = when (tier) {
    DeviceTier.HIGH_END -> IosCategory.Green
    DeviceTier.MID_TIER -> IosCategory.Orange
    DeviceTier.LOW_END -> IosCategory.Red
}

// ─── iOS「設定」風格配色（蘋果設計美學，淺色 / 深色兩套，隨主題切換）───
/**
 * iOS 風配色。`internal` 而非 `private`：`com.speakmylife.app.aphasia` 底下的
 * 「我的專屬發音」是從設定進去的子畫面，必須跟這裡用同一套色，
 * 否則同一個流程裡會出現兩套色盤（實測看起來很雜）。
 */
internal data class IosScheme(
    val bg: Color, val card: Color, val label: Color, val secondary: Color,
    val separator: Color, val blue: Color, val green: Color, val red: Color,
    val orange: Color, val chevron: Color
)

internal val IosDarkScheme = IosScheme(
    bg = Color(0xFF000000), card = Color(0xFF1C1C1E), label = Color(0xFFFFFFFF),
    secondary = Color(0xFF98989F), separator = Color(0xFF38383A),
    blue = Color(0xFF0A84FF), green = Color(0xFF30D158), red = Color(0xFFFF453A),
    orange = Color(0xFFFF9F0A), chevron = Color(0xFF5B5B60)
)

internal val IosLightScheme = IosScheme(
    bg = Color(0xFFF2F2F7), card = Color(0xFFFFFFFF), label = Color(0xFF000000),
    secondary = Color(0xFF6C6C70), separator = Color(0xFFC6C6C8),
    blue = Color(0xFF007AFF), green = Color(0xFF34C759), red = Color(0xFFFF3B30),
    orange = Color(0xFFFF9500), chevron = Color(0xFFBFBFC4)
)

/**
 * 分類圖示色彩對照（延伸 Apple 系統色板，語意固定不隨淺/深色主題切換——
 * 色塊本身是實色背景＋白色圖示，在白卡或黑卡上都夠對比）。
 */
/**
 * 診斷日誌檢視器。
 *
 * 存在的理由很具體：先前查「唸出來的聲音很怪」時，App 內其實已經有一份合成日誌
 * （TtsModule 的 _piperSynthesisLog），但沒有任何畫面在讀它，只活在記憶體裡，
 * 結果只能插 USB 抓 logcat，還因為猜錯 tag 白繞一圈。現在一律落地成檔案，
 * 並且讓使用者自己就能看、能分享——回報問題時不必再依賴我們手上有沒有那支手機。
 */
@Composable
private fun DiagnosticLogPanel(p: com.speakmylife.app.ui.theme.AppPalette) {
    val c = currentIosScheme()
    val context = LocalContext.current
    val lines by com.speakmylife.app.ai.DiagnosticLog.recent.collectAsState()
    // 只看得到失敗與降級——出問題時九成只需要這些
    var onlyProblems by remember { mutableStateOf(false) }
    val shown = remember(lines, onlyProblems) {
        if (onlyProblems) lines.filter { " E [" in it || " W [" in it } else lines
    }

    Column(modifier = Modifier.fillMaxWidth().padding(horizontal = 4.dp)) {
        Text(
            I18n.tr("每一次語音辨識、句子重組、語音合成都會記錄在手機本機。回報問題時請按「分享」把它傳出來。"),
            fontSize = 12.sp, color = c.secondary,
            modifier = Modifier.padding(horizontal = 12.dp, vertical = 8.dp)
        )

        Row(
            horizontalArrangement = Arrangement.spacedBy(6.dp),
            modifier = Modifier.fillMaxWidth().padding(horizontal = 12.dp, vertical = 4.dp)
        ) {
            OutlinedButton(
                onClick = {
                    val text = com.speakmylife.app.ai.DiagnosticLog.dumpText()
                    context.startActivity(
                        android.content.Intent.createChooser(
                            android.content.Intent(android.content.Intent.ACTION_SEND).apply {
                                type = "text/plain"
                                putExtra(android.content.Intent.EXTRA_SUBJECT, I18n.tr("語織者") + " " + I18n.tr("診斷日誌"))
                                putExtra(android.content.Intent.EXTRA_TEXT, text)
                            }, I18n.tr("分享診斷日誌")
                        )
                    )
                },
                contentPadding = PaddingValues(horizontal = 10.dp, vertical = 4.dp),
                shape = RoundedCornerShape(10.dp),
                modifier = Modifier.weight(1f)
            ) {
                Icon(Icons.Default.Share, null, modifier = Modifier.size(15.dp))
                Spacer(Modifier.width(4.dp))
                Text(I18n.tr("分享"), fontSize = 12.sp)
            }
            OutlinedButton(
                onClick = { onlyProblems = !onlyProblems },
                contentPadding = PaddingValues(horizontal = 10.dp, vertical = 4.dp),
                shape = RoundedCornerShape(10.dp),
                modifier = Modifier.weight(1f)
            ) {
                Text(
                    if (onlyProblems) I18n.tr("顯示全部") else I18n.tr("只看問題"),
                    fontSize = 12.sp
                )
            }
            OutlinedButton(
                onClick = { com.speakmylife.app.ai.DiagnosticLog.clear() },
                contentPadding = PaddingValues(horizontal = 10.dp, vertical = 4.dp),
                shape = RoundedCornerShape(10.dp),
                modifier = Modifier.weight(1f)
            ) {
                Text(I18n.tr("清除"), fontSize = 12.sp, color = IosCategory.Red)
            }
        }

        if (shown.isEmpty()) {
            Text(
                I18n.tr("目前沒有紀錄。操作一次語音或朗讀之後回來看。"),
                fontSize = 12.sp, color = c.secondary,
                modifier = Modifier.padding(12.dp)
            )
        } else {
            // 新的在最上面：出問題後打開就直接看到剛剛發生的事，不必捲到底
            Column(modifier = Modifier.fillMaxWidth().padding(horizontal = 8.dp)) {
                shown.asReversed().forEach { line ->
                    val tint = when {
                        " E [" in line -> IosCategory.Red
                        " W [" in line -> IosCategory.Orange
                        else -> c.secondary
                    }
                    Text(
                        line,
                        fontSize = 10.sp,
                        lineHeight = 14.sp,
                        color = tint,
                        fontFamily = androidx.compose.ui.text.font.FontFamily.Monospace,
                        modifier = Modifier.fillMaxWidth().padding(vertical = 2.dp)
                    )
                }
            }
        }

        Text(
            I18n.tr("檔案位置：Android/data/…/files/diagnostics/（保留 7 天）"),
            fontSize = 10.sp, color = c.secondary,
            modifier = Modifier.padding(12.dp)
        )
    }
}

internal object IosCategory {
    val Blue = Color(0xFF007AFF)
    val Green = Color(0xFF34C759)
    val Red = Color(0xFFFF3B30)
    val Orange = Color(0xFFFF9500)
    val Purple = Color(0xFFAF52DE)
    val Teal = Color(0xFF30B0C7)
    val Pink = Color(0xFFFF2D55)
    val Indigo = Color(0xFF5856D6)
    val Gray = Color(0xFF8E8E93)
}

/**
 * iOS 風彩色圓角圖示方塊（分類辨識用，取代個別發光邊框）。
 *
 * 用向量圖示（Material Icons）而不是 emoji：emoji 由系統字型渲染，
 * 各家 Android 長得不一樣、也吃不到白色 tint；向量圖無限縮放不糊、
 * 顏色可控，跟 iOS SF Symbols 的呈現一致。
 */
@Composable
private fun IconChip(
    icon: androidx.compose.ui.graphics.vector.ImageVector,
    tint: Color,
    size: androidx.compose.ui.unit.Dp = 28.dp
) {
    Box(
        modifier = Modifier
            .size(size)
            .clip(RoundedCornerShape(size * 0.25f))
            .background(tint),
        contentAlignment = Alignment.Center
    ) {
        Icon(
            icon, null,
            tint = Color.White,
            modifier = Modifier.size(size * 0.62f)
        )
    }
}

/**
 * 依「當前 LocalAppPalette 的亮度」推算 iOS 配色：
 * 主畫面 → 跟著主題；浮動面板（FloatingPanel 會把 LocalAppPalette 換成 iosReadable）→ 跟著面板深淺。
 * 兩邊都靠同一個來源，不會出現「深卡配黑字」的不一致。
 */
@Composable
internal fun currentIosScheme(): IosScheme {
    val bg = LocalAppPalette.current.darkBg
    val lum = bg.red * 0.299f + bg.green * 0.587f + bg.blue * 0.114f
    return if (lum > 0.5f) IosLightScheme else IosDarkScheme
}

// ─── Section / Row helpers（iOS inset-grouped 樣式）───

@Composable
private fun Section(
    title: String,
    icon: androidx.compose.ui.graphics.vector.ImageVector,
    p: com.speakmylife.app.ui.theme.AppPalette,
    content: @Composable () -> Unit
) {
    val c = currentIosScheme()
    Column(modifier = Modifier.fillMaxWidth()) {
        // 分組標題在卡片上方（iOS 風：灰色、非粗體、左內縮）
        Text(
            title,
            fontSize = 13.sp,
            color = c.secondary,
            modifier = Modifier.padding(start = 16.dp, end = 16.dp, bottom = 7.dp)
        )
        Column(
            modifier = Modifier
                .fillMaxWidth()
                .clip(RoundedCornerShape(10.dp))
                .background(c.card)
                .padding(horizontal = 16.dp, vertical = 6.dp)
        ) {
            content()
        }
    }
}

/** iOS 列容器：上下 11、最小 44dp（左右內縮由 Section 提供）。icon 非空時左側加彩色圖示方塊。 */
@Composable
private fun IosCell(
    icon: androidx.compose.ui.graphics.vector.ImageVector? = null,
    iconTint: Color = IosCategory.Gray,
    onClick: (() -> Unit)? = null,
    content: @Composable androidx.compose.foundation.layout.RowScope.() -> Unit
) {
    Row(
        verticalAlignment = Alignment.CenterVertically,
        modifier = Modifier
            .fillMaxWidth()
            .then(if (onClick != null) Modifier.clickable(onClick = onClick) else Modifier)
            .heightIn(min = 44.dp)
            .padding(vertical = 11.dp),
    ) {
        if (icon != null) {
            IconChip(icon, iconTint)
            Spacer(Modifier.width(11.dp))
        }
        content()
    }
}

@Composable
private fun ChoiceRow(
    label: String,
    sub: String,
    selected: Boolean,
    onClick: () -> Unit,
    p: com.speakmylife.app.ui.theme.AppPalette,
    icon: androidx.compose.ui.graphics.vector.ImageVector? = null,
    iconTint: Color = IosCategory.Gray
) {
    val c = currentIosScheme()
    IosCell(icon = icon, iconTint = iconTint, onClick = onClick) {
        Column(modifier = Modifier.weight(1f)) {
            Text(label, fontSize = 17.sp, color = c.label)
            if (sub.isNotBlank()) {
                Text(sub, fontSize = 13.sp, color = c.secondary, lineHeight = 17.sp)
            }
        }
        if (selected) {
            Spacer(Modifier.width(10.dp))
            Icon(Icons.Default.Check, null, tint = c.blue, modifier = Modifier.size(20.dp))
        }
    }
}

/** 純文字動作列（Google 登入／登出／刪除背景這類無圖示的動作），indent 對齊上方有圖示的列。 */
@Composable
private fun IosTextActionRow(
    label: String,
    tint: Color,
    onClick: () -> Unit,
    indent: Boolean = false
) {
    IosCell(onClick = onClick) {
        if (indent) Spacer(Modifier.width(39.dp))
        Text(label, fontSize = 17.sp, color = tint, modifier = Modifier.weight(1f))
    }
}

/**
 * 右上角帳號頭像（Chrome 風）：只顯示圓形頭像，不預先露出名字；
 * 點開才是下拉選單，裡面才有名字／狀態／登出，或未登入時的登入選項。
 */
@Composable
private fun AccountAvatarButton(
    cloudUser: String?,
    cloudEmail: String?,
    cloudUserPhoto: String?,
    cloudStatus: String,
    onSignInGoogle: () -> Unit,
    onSignInAnon: () -> Unit,
    onSignOut: () -> Unit
) {
    val iosC = currentIosScheme()
    var expanded by remember { mutableStateOf(false) }
    Box {
        IconButton(onClick = { expanded = true }, modifier = Modifier.size(40.dp)) {
            if (!cloudUserPhoto.isNullOrBlank()) {
                AsyncImage(
                    model = cloudUserPhoto,
                    contentDescription = I18n.tr("帳號"),
                    contentScale = ContentScale.Crop,
                    modifier = Modifier.size(30.dp).clip(CircleShape)
                )
            } else {
                Box(
                    modifier = Modifier
                        .size(30.dp)
                        .clip(CircleShape)
                        .background(if (cloudUser != null) iosC.blue else iosC.separator),
                    contentAlignment = Alignment.Center
                ) {
                    Icon(
                        Icons.Default.Person, null,
                        tint = if (cloudUser != null) Color.White else iosC.secondary,
                        modifier = Modifier.size(18.dp)
                    )
                }
            }
        }
        DropdownMenu(expanded = expanded, onDismissRequest = { expanded = false }) {
            if (cloudUser != null) {
                Column(modifier = Modifier.padding(horizontal = 16.dp, vertical = 8.dp).widthIn(min = 180.dp)) {
                    Text(cloudUser, fontSize = 15.sp, fontWeight = FontWeight.Medium, color = iosC.label)
                    // 名字底下一定要有信箱。兩個 Google 帳號的顯示名稱與大頭貼
                    // 常常一模一樣（同一個人），只有信箱看得出現在登的是哪一個——
                    // 而雲端上的曲庫與專屬發音只存在其中一個帳號裡。
                    if (!cloudEmail.isNullOrBlank() && cloudEmail != cloudUser) {
                        Text(cloudEmail, fontSize = 12.sp, color = iosC.secondary, lineHeight = 16.sp)
                    }
                    if (cloudStatus.isNotBlank()) {
                        Text(cloudStatus, fontSize = 12.sp, color = iosC.secondary, lineHeight = 16.sp)
                    }
                }
                HorizontalDivider()
                DropdownMenuItem(
                    text = { Text(I18n.tr("登出"), color = iosC.red) },
                    onClick = { expanded = false; onSignOut() }
                )
            } else {
                DropdownMenuItem(
                    text = { Text(I18n.tr("Google 登入")) },
                    onClick = { expanded = false; onSignInGoogle() }
                )
                DropdownMenuItem(
                    text = { Text(I18n.tr("以訪客身份繼續")) },
                    onClick = { expanded = false; onSignInAnon() }
                )
            }
        }
    }
}

@Composable
private fun SliderRow(
    valueLabel: String,
    value: Float,
    valueRange: ClosedFloatingPointRange<Float>,
    steps: Int,
    onChange: (Float) -> Unit,
    p: com.speakmylife.app.ui.theme.AppPalette
) {
    val c = currentIosScheme()
    Row(verticalAlignment = Alignment.CenterVertically, modifier = Modifier.fillMaxWidth().padding(vertical = 4.dp)) {
        Slider(
            value = value,
            onValueChange = onChange,
            valueRange = valueRange,
            steps = steps,
            colors = SliderDefaults.colors(thumbColor = Color.White, activeTrackColor = c.blue, inactiveTrackColor = c.separator),
            modifier = Modifier.weight(1f)
        )
        Spacer(Modifier.width(12.dp))
        Text(valueLabel, fontSize = 15.sp, color = c.secondary)
    }
}

@Composable
private fun AdvancedEntryRow(
    label: String,
    onClick: () -> Unit,
    p: com.speakmylife.app.ui.theme.AppPalette,
    icon: androidx.compose.ui.graphics.vector.ImageVector? = null,
    iconTint: Color = IosCategory.Gray,
    /** iOS 慣例：目前值以灰字顯示在 chevron 左邊（例如「嚴重程度  輕度 ›」）。 */
    value: String? = null
) {
    val c = currentIosScheme()
    IosCell(icon = icon, iconTint = iconTint, onClick = onClick) {
        Text(label, color = c.label, fontSize = 17.sp, modifier = Modifier.weight(1f))
        if (!value.isNullOrBlank()) {
            Text(value, color = c.secondary, fontSize = 17.sp)
            Spacer(Modifier.width(6.dp))
        }
        Text("›", color = c.chevron, fontSize = 20.sp)
    }
}

/** iOS 開關列：標題 + 說明 + 系統綠開關。 */
@Composable
private fun IosToggleRow(
    title: String,
    sub: String,
    checked: Boolean,
    onChange: (Boolean) -> Unit,
    icon: androidx.compose.ui.graphics.vector.ImageVector? = null,
    iconTint: Color = IosCategory.Gray
) {
    val c = currentIosScheme()
    IosCell(icon = icon, iconTint = iconTint) {
        Column(modifier = Modifier.weight(1f)) {
            Text(title, fontSize = 17.sp, color = c.label)
            if (sub.isNotBlank()) Text(sub, fontSize = 13.sp, color = c.secondary, lineHeight = 17.sp)
        }
        Spacer(Modifier.width(10.dp))
        Switch(
            checked = checked,
            onCheckedChange = onChange,
            colors = androidx.compose.material3.SwitchDefaults.colors(
                checkedThumbColor = Color.White,
                checkedTrackColor = c.green,
                checkedBorderColor = c.green,
                uncheckedThumbColor = Color.White,
                uncheckedTrackColor = c.separator,
                uncheckedBorderColor = Color.Transparent
            )
        )
    }
}

