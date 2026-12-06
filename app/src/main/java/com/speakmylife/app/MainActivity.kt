package com.speakmylife.app

import com.speakmylife.app.ui.I18n

import android.os.Bundle
import android.webkit.WebView
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.WindowInsets
import androidx.compose.foundation.layout.WindowInsetsSides
import androidx.compose.foundation.layout.only
import androidx.compose.foundation.layout.safeDrawing
import androidx.compose.foundation.layout.widthIn
import androidx.compose.foundation.layout.windowInsetsPadding
import androidx.compose.foundation.layout.consumeWindowInsets
import androidx.compose.foundation.layout.imePadding
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.requiredSize
import androidx.compose.ui.draw.alpha
import androidx.compose.ui.draw.scale
import androidx.compose.animation.fadeIn
import androidx.compose.animation.fadeOut
import androidx.compose.animation.slideInHorizontally
import androidx.compose.animation.slideInVertically
import androidx.compose.animation.slideOutHorizontally
import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.animation.core.tween
import androidx.compose.ui.text.font.FontWeight
import com.speakmylife.app.ui.theme.Motion
import com.speakmylife.app.ui.theme.isLight
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.BarChart
import androidx.compose.material.icons.filled.GridView
import androidx.compose.material.icons.filled.History
import androidx.compose.material.icons.filled.Home
import androidx.compose.material.icons.filled.School
import androidx.compose.material.icons.filled.Settings
import androidx.compose.material3.*
import com.speakmylife.app.ui.bilingual.Text
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.runtime.remember
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalConfiguration
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.lifecycle.viewmodel.compose.viewModel
import android.view.WindowManager
import androidx.compose.runtime.DisposableEffect
import androidx.navigation.compose.NavHost
import androidx.navigation.compose.composable
import androidx.navigation.compose.currentBackStackEntryAsState
import androidx.navigation.compose.rememberNavController
import com.speakmylife.app.ai.SpeakMyLifeViewModel
import com.speakmylife.app.ui.AacScreen
import com.speakmylife.app.ui.BlinkScanOverlay
import com.speakmylife.app.ui.EyeGesturesOverlay
import com.speakmylife.app.ui.GazeCursorOverlay
import com.speakmylife.app.ui.HistoryScreen
import com.speakmylife.app.ui.LocaleProvider
import com.speakmylife.app.ui.RehabScreen
import com.speakmylife.app.ui.SettingsScreen
import com.speakmylife.app.ui.SpeakMyLifeScreen
import com.speakmylife.app.ui.report.ReportScreen
import com.speakmylife.app.ui.settings.ExtendedSettingsScreen
import com.speakmylife.app.ui.training.StoryTrainingScreen
import com.speakmylife.app.ui.theme.LocalAppPalette
import com.speakmylife.app.ui.theme.backgroundGradient
import com.speakmylife.app.ui.BouncyNavIcon
import com.speakmylife.app.ui.GlassEdge
import com.speakmylife.app.ui.GlassNavItem
import com.speakmylife.app.ui.LiquidAmbientBackdrop
import com.speakmylife.app.ui.LiquidGlassNavBar
import com.speakmylife.app.ui.liquidGlassBar
import com.speakmylife.app.ui.glassBackdropSource
import androidx.compose.foundation.layout.calculateStartPadding
import androidx.compose.foundation.layout.calculateEndPadding
import androidx.compose.foundation.background
import com.speakmylife.app.ui.theme.MyApplicationTheme
import coil.compose.AsyncImage
import android.content.Intent
import android.media.projection.MediaProjectionManager
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.setValue
import kotlinx.coroutines.CompletableDeferred
import kotlinx.coroutines.flow.first
import com.speakmylife.app.demo.DemoController
import com.speakmylife.app.demo.ScreenRecordService
import com.speakmylife.app.ui.DemoOverlay
import com.speakmylife.app.ui.DemoPickerDialog

class MainActivity : ComponentActivity() {

    // EyeGestures WebView 跨 composable 存活（用於 evaluateJavascript 重置校準）
    private var eyeGesturesWebViewRef: WebView? = null

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        // 盡量早——App 剛啟動那幾行（引擎選了哪個、金鑰讀到沒）往往就是後面出問題的原因。
        com.speakmylife.app.ai.DiagnosticLog.init(this)
        com.speakmylife.app.ui.bilingual.Bilingual.init(this)
        com.speakmylife.app.ai.DiagnosticLog.i(
            com.speakmylife.app.ai.DiagnosticLog.Cat.UI, "App 啟動",
            "版本=${BuildConfig.VERSION_NAME}(${BuildConfig.VERSION_CODE}) " +
                "Android=${android.os.Build.VERSION.SDK_INT} 機型=${android.os.Build.MODEL}"
        )
        enableEdgeToEdge()
        setContent {
            val viewModel: SpeakMyLifeViewModel = viewModel()
            val settings by viewModel.settings.collectAsState()
            MyApplicationTheme(darkMode = settings.darkMode, glass = settings.glass, fontScale = settings.fontScale, highContrast = settings.highContrast) {
                LocaleProvider(language = settings.language) {
                  androidx.compose.runtime.CompositionLocalProvider(
                    com.speakmylife.app.ui.bilingual.LocalBilingual provides
                        com.speakmylife.app.ui.bilingual.BilingualConfig(
                            primary = settings.language,
                            secondary = settings.secondaryLanguage.takeIf { settings.bilingualEnabled }
                        )
                  ) {
                    val navController = rememberNavController()
                    val navBackStackEntry by navController.currentBackStackEntryAsState()
                    val currentRoute = navBackStackEntry?.destination?.route
                    // 玻璃導覽列要模糊的內容（見 GlassBackdrop.kt）
                    val navBackdrop = com.speakmylife.app.ui.rememberGlassBackdrop()

                    // 自動化測試側門：只在 debug 版接上。BuildConfig.DEBUG 是編譯期常數，
                    // release 建置時整段會被 R8 判定不可達而移除；接收廣播的 receiver
                    // 本來就只宣告在 src/debug/AndroidManifest.xml，正式版沒有入口。
                    if (BuildConfig.DEBUG) {
                        LaunchedEffect(navController) {
                            com.speakmylife.app.testing.TestHooks.navigator = { route -> navController.go(route) }
                            com.speakmylife.app.testing.TestHooks.attach(this@MainActivity, viewModel.testBridge)
                        }
                        LaunchedEffect(currentRoute) {
                            com.speakmylife.app.testing.TestHooks.currentRoute = currentRoute ?: ""
                        }
                    }

                    // 眨眼掃描：路由改變時更新全域 scan targets
                    val eyeSettings by viewModel.settings.collectAsState()
                    LaunchedEffect(currentRoute, eyeSettings.eyeControlEnabled, eyeSettings.eyeControlMode) {
                        if (!eyeSettings.eyeControlEnabled) return@LaunchedEffect
                        val tabs = listOf(
                            I18n.tr("重組") to "main",
                            I18n.tr("圖卡") to "aac",
                            I18n.tr("語音復健") to "rehab",
                            I18n.tr("報告") to "report",
                            I18n.tr("歷史") to "history",
                            I18n.tr("設定") to "settings"
                        )
                        viewModel.registerScanTargets(tabs.map { (label, route) ->
                            SpeakMyLifeViewModel.ScanTarget(label) { navController.go(route) }
                        })
                    }
                    // ── 一鍵自動演示 ＋ 螢幕錄影 ──
                    // 順序是被 Android 14 綁死的：先啟動 foregroundServiceType="mediaProjection"
                    // 的前景服務，之後才拿得到 MediaProjection。而且授權那張系統對話框只能
                    // 由使用者手勢觸發，所以旁白要先合成完（可能好幾分鐘）、再要授權、再開錄，
                    // 否則授權票券放太久會失效。
                    var showDemoPicker by rememberSaveable { mutableStateOf(false) }
                    val demoScope = rememberCoroutineScope()
                    val projectionConsent = remember { mutableStateOf<CompletableDeferred<Pair<Int, Intent>?>?>(null) }
                    val projectionLauncher = rememberLauncherForActivityResult(
                        ActivityResultContracts.StartActivityForResult()
                    ) { res ->
                        val data = res.data
                        projectionConsent.value?.complete(
                            if (res.resultCode == RESULT_OK && data != null) res.resultCode to data else null
                        )
                        projectionConsent.value = null
                    }

                    val palette = LocalAppPalette.current
                    val hasCustomBackground = settings.customBackgroundUri.isNotBlank()

                    // 視窗寬度決定導覽擺哪：短邊不足時（橫向手機）底部導覽會吃掉本來就
                    // 不夠的高度，圖卡整片被擠到畫面外。寬螢幕改用側邊導覽軌，把垂直
                    // 空間全留給內容。600dp 是 Material 的 compact/medium 分界。
                    val cfg = LocalConfiguration.current
                    val useRail = cfg.screenWidthDp >= 600
                    // 橫向手機的短邊只剩約 390dp，六個「圖示＋文字」的軌道項要 430dp 以上，
                    // 最後一項（設定）會被切掉。矮螢幕改成只顯示圖示，並讓軌道可捲動保底。
                    val compactRail = cfg.screenHeightDp < 480
                    val tabs = listOf(
                        NavTab("main",     Icons.Default.Home,     stringResource(R.string.nav_main)),
                        NavTab("rehab",    Icons.Default.School,   stringResource(R.string.nav_rehab)),
                        // 圖卡（AAC）獨立成一級分頁：對很多患者這才是最常用的輸入方式，
                        // 藏在重組畫面的按鈕後面等於多一步才能講話
                        NavTab("aac",      Icons.Default.GridView, I18n.tr("圖卡")),
                        NavTab("report",   Icons.Default.BarChart, stringResource(R.string.nav_report)),
                        NavTab("history",  Icons.Default.History,  stringResource(R.string.nav_history)),
                        NavTab("settings", Icons.Default.Settings, stringResource(R.string.nav_settings)),
                    )

                    // 選中指示器：主色的淡色膠囊。原本用背景色當指示器，在淺色主題上
                    // 幾乎看不出「現在在哪一頁」。膠囊本身由 Material 動畫展開／收起，
                    // 這裡只負責顏色夠明顯（高對比下是黑底上的淡黃膠囊＋亮黃圖示）。
                    val navIndicator = palette.neonCyan.copy(alpha = if (palette.isLight) 0.14f else 0.20f)
                    // 切頁方向跟著導覽列的左右順序：往右邊的分頁就從右邊滑進來，
                    // 讓「我現在在第幾頁」有空間感。位移只有 1/12 寬、搭配淡入，
                    // 夠表達方向又不會整片甩過去讓人頭暈。不在分頁列上的子頁（設定內頁、
                    // 訓練）改成由下方輕輕浮上，表示「進到更深一層」。
                    val tabOrder = tabs.map { it.route }
                    fun navDirection(from: String?, to: String?): Int {
                        val a = tabOrder.indexOf(from)
                        val b = tabOrder.indexOf(to)
                        return if (a < 0 || b < 0) 0 else if (b > a) 1 else if (b < a) -1 else 0
                    }

                    Box(
                        modifier = Modifier
                            .fillMaxSize()
                            // 主題漸層底改畫在最外層：各分頁、玻璃標題列、玻璃導覽列都透出同一片底
                            .then(if (hasCustomBackground) Modifier else Modifier.background(palette.backgroundGradient))
                    ) {
                        if (hasCustomBackground) {
                            AsyncImage(
                                model = settings.customBackgroundUri,
                                contentDescription = null,
                                contentScale = ContentScale.Crop,
                                modifier = Modifier.fillMaxSize()
                            )
                        } else {
                            // Liquid Glass 後面的品牌色光暈（緩慢漂移；高對比不畫、減少動態時靜止）
                            LiquidAmbientBackdrop(palette, Modifier.fillMaxSize())
                        }
                        Row(modifier = Modifier.fillMaxSize()) {
                        if (useRail) {
                            NavigationRail(
                                containerColor = androidx.compose.ui.graphics.Color.Transparent,
                                modifier = Modifier
                                    .liquidGlassBar(palette, if (hasCustomBackground) 0.92f else 0.82f, GlassEdge.End)
                                    .windowInsetsPadding(WindowInsets.safeDrawing.only(WindowInsetsSides.Start + WindowInsetsSides.Vertical))
                                    .verticalScroll(rememberScrollState())
                            ) {
                                // 導覽軌垂直置中：橫向手機的軌道很矮，靠上排會離拇指太遠
                                if (!compactRail) Spacer(Modifier.weight(1f))
                                tabs.forEach { tab ->
                                    val selected = currentRoute == tab.route
                                    NavigationRailItem(
                                        icon = { NavIcon(tab, selected) },
                                        label = if (compactRail) null else {
                                            { Text(tab.label, fontSize = 10.sp, maxLines = 1, overflow = TextOverflow.Ellipsis,
                                                   fontWeight = if (selected) FontWeight.Bold else FontWeight.Normal) }
                                        },
                                        selected = selected,
                                        onClick = { navController.go(tab.route) },
                                        colors = NavigationRailItemDefaults.colors(
                                            selectedIconColor = palette.neonCyan,
                                            selectedTextColor = palette.neonCyan,
                                            unselectedIconColor = palette.textMuted,
                                            unselectedTextColor = palette.textMuted,
                                            indicatorColor = navIndicator
                                        )
                                    )
                                }
                                if (!compactRail) Spacer(Modifier.weight(1f))
                            }
                        }
                        Scaffold(
                            modifier = Modifier.fillMaxSize(),
                            // 沒有自訂背景時透明：漸層底與光暈畫在外層 Box，玻璃導覽列才透得到
                            containerColor = if (hasCustomBackground) palette.darkBg.copy(alpha = 0.78f) else androidx.compose.ui.graphics.Color.Transparent,
                            bottomBar = {
                                // 寬螢幕改用左側導覽軌（在 Scaffold 外層），這裡就不重複出現
                                if (!useRail) {
                                    // NavigationBar 是固定 80dp 高、每格等寬的。字級拉大時
                                    // 11sp 的「重組／復健」塞不進那一格，會被縮成純粹的「…」——
                                    // 六個一模一樣的「…」比沒有標籤還糟。圖示本身就認得出來，
                                    // 而且選中的那個有底色，所以字大到放不下就直接不顯示文字。
                                    val fsNav = LocalDensity.current.fontScale.coerceAtLeast(0.1f)
                                    val navLabels = fsNav < 1.8f
                                    // 液態玻璃導覽列＋會拉伸回彈的液體指示器（見 LiquidGlass.kt）
                                    LiquidGlassNavBar(
                                        palette = palette,
                                        items = tabs.map { GlassNavItem(it.icon, it.label) },
                                        selectedIndex = tabs.indexOfFirst { it.route == currentRoute },
                                        onSelect = { i -> navController.go(tabs[i].route) },
                                        showLabels = navLabels,
                                        backdrop = navBackdrop,
                                        opacity = if (hasCustomBackground) 0.92f else 0.80f
                                    )
                                }
                            }
                        ) { innerPadding ->
                            // 晶透毛玻璃：首頁清單延伸到玻璃導覽列後面，捲動時從模糊的玻璃下穿過。
                            // 其他分頁照舊停在導覽列上方（它們的清單沒有預留底部空間）。
                            val underBar = palette.glass && !useRail && currentRoute == "main"
                            val navInset = innerPadding.calculateBottomPadding()
                            val ld = androidx.compose.ui.platform.LocalLayoutDirection.current
                            // 平板／橫向：內容置中並收在可讀寬度內。整行拉到兩千像素會讓
                            // 眼睛從行尾找不回行首，對失語症患者更吃力。
                            androidx.compose.runtime.CompositionLocalProvider(
                                com.speakmylife.app.ui.LocalBottomOverlayInset provides (if (underBar) navInset else 0.dp)
                            ) {
                            Box(
                                modifier = Modifier
                                    .fillMaxSize()
                                    .padding(
                                        start = innerPadding.calculateStartPadding(ld),
                                        top = innerPadding.calculateTopPadding(),
                                        end = innerPadding.calculateEndPadding(ld),
                                        bottom = if (underBar) 0.dp else navInset,
                                    )
                                    .consumeWindowInsets(innerPadding)
                                    // 鍵盤彈出來時把內容區縮到鍵盤上面。
                                    //
                                    // enableEdgeToEdge() 等於 decorFitsSystemWindows=false，
                                    // 系統就不再幫我們 resize/pan 了——沒有這一行，鍵盤會直接
                                    // 蓋住輸入框，使用者打字看不到自己打了什麼，要先收鍵盤或
                                    // 手動往下滑才看得到。主畫面上面還有「快速求救」與情境卡，
                                    // 輸入框本來就偏下，蓋住的機率是百分之百。
                                    .imePadding()
                                    .glassBackdropSource(navBackdrop),
                                contentAlignment = Alignment.TopCenter
                            ) {
                            NavHost(
                                navController = navController,
                                startDestination = "main",
                                modifier = Modifier
                                    .fillMaxSize()
                                    .widthIn(max = 840.dp),
                                // 預設是 700ms 交叉淡化，對「點了沒反應？」的使用者太慢、又看不出方向。
                                // 系統關掉動畫時 Compose 會把這些時長縮成 0，不需要另外判斷。
                                enterTransition = {
                                    val d = navDirection(initialState.destination.route, targetState.destination.route)
                                    val fade = fadeIn(tween(Motion.Standard, easing = Motion.StandardEasing))
                                    if (d == 0) fade + slideInVertically(tween(Motion.Standard, easing = Motion.Emphasized)) { h -> h / 24 }
                                    else fade + slideInHorizontally(tween(Motion.Standard, easing = Motion.Emphasized)) { w -> d * w / 12 }
                                },
                                exitTransition = {
                                    val d = navDirection(initialState.destination.route, targetState.destination.route)
                                    val fade = fadeOut(tween(Motion.Quick))
                                    if (d == 0) fade
                                    else fade + slideOutHorizontally(tween(Motion.Standard, easing = Motion.Emphasized)) { w -> -d * w / 12 }
                                },
                                popEnterTransition = { fadeIn(tween(Motion.Standard, easing = Motion.StandardEasing)) },
                                popExitTransition = {
                                    fadeOut(tween(Motion.Quick)) +
                                        androidx.compose.animation.slideOutVertically(tween(Motion.Standard)) { h -> h / 24 }
                                }
                            ) {
                            composable("main") {
                                SpeakMyLifeScreen(
                                    viewModel = viewModel,
                                    onPracticeSentence = { sentence ->
                                        viewModel.startRehab(sentence)
                                        navController.go("rehab")
                                    },
                                    onOpenAacFull = { navController.go("aac") },
                                    onNavigate = { route -> navController.go(route) }
                                )
                            }
                            composable("rehab") {
                                RehabScreen(
                                    viewModel = viewModel,
                                    onTraining = { navController.go("training") }
                                )
                            }
                            composable("aac") { AacScreen(viewModel = viewModel) }
                            // ── 我的專屬發音（com.speakmylife.app.aphasia）──────────────
                            // 從「設定 → 我的專屬發音」進來。刻意不放頂層分頁：
                            // 這是一次性設定，設好之後就在主畫面的收音流程裡自動生效。
                            composable("phrase_shortcuts") {
                                val graph = viewModel.aphasiaGraph
                                val vm: com.speakmylife.app.aphasia.presentation.settings.PhraseShortcutViewModel =
                                    viewModel {
                                        com.speakmylife.app.aphasia.presentation.settings.PhraseShortcutViewModel(
                                            graph,
                                            com.speakmylife.app.aphasia.data.local.PhraseLibrarySource(applicationContext),
                                            viewModel.settingsRepository,
                                        )
                                    }
                                com.speakmylife.app.aphasia.presentation.settings.PhraseShortcutScreen(
                                    viewModel = vm,
                                    onBack = { navController.popBackStack() }
                                )
                            }
                            composable("history") {
                                HistoryScreen(
                                    viewModel = viewModel,
                                    onBack = { navController.popBackStack() }
                                )
                            }
                            composable("settings") {
                                SettingsScreen(
                                    viewModel = viewModel,
                                    onAdvanced = { navController.go("settings_extended") },
                                    onTeachSound = { navController.go("phrase_shortcuts") },
                                    onOpenDemo = { showDemoPicker = true },
                                    onStartCalibration = {
                                        // 呼叫 EyeGestures JS 重置校準
                                        eyeGesturesWebViewRef?.evaluateJavascript("window.egRecalibrate && window.egRecalibrate();", null)
                                        viewModel.recalibrateEyeGestures()
                                    }
                                )
                            }
                            composable("report") {
                                ReportScreen(
                                    aggregator = viewModel.reportAggregator,
                                    settingsRepo = viewModel.settingsRepository,
                                    onExportCsv = { viewModel.buildRehabCsvShare() },
                                    onExportPdf = { viewModel.buildRehabPdfShare() }
                                )
                            }
                            composable("training") {
                                val tier = viewModel.deviceTier.collectAsState().value
                                StoryTrainingScreen(
                                    developerMode = settings.developerMode,
                                    deviceTier = tier,
                                    engine = viewModel.currentEngine,
                                    dao = viewModel.storyTrainingDao
                                )
                            }
                            composable("settings_extended") {
                                ExtendedSettingsScreen(
                                    settingsRepo = viewModel.settingsRepository,
                                    onClearAllHistory = { viewModel.clearAllHistory() },
                                    onImportCorpus = { items -> viewModel.appendCorpus(items) },
                                    onUseCurrentGpsAsHome = { viewModel.useCurrentGpsAsHome() }
                                )
                            }
                        }
                        // 危機介入「與家人對話」視窗（Dialog 自成 window）
                        com.speakmylife.app.ui.CrisisConversationWindow(viewModel = viewModel)
                        }
                        }   // CompositionLocalProvider（LocalBottomOverlayInset）
                        }   // Box（內容置中）
                        }   // Row（導覽軌 + 內容）

                        // ── 全螢幕 overlay：放在 Scaffold 之外的最外層 Box，
                        //    才能蓋過底部導覽列，讓鼻控游標可以點到底部分頁。 ──
                        // 鼻子頭控背景 WebView：保持 VISIBLE 但縮到極小且近乎透明，確保 rAF 持續送幀。
                        val eyeState by viewModel.eyeControlState.collectAsState()
                        // 鼻控靈敏度：設定頁滑桿改動 → 即時注入 nose_tracker.html
                        LaunchedEffect(settings.noseSensitivity, eyeSettings.eyeControlEnabled) {
                            eyeGesturesWebViewRef?.evaluateJavascript(
                                "window.egSetSensitivity && window.egSetSensitivity(${settings.noseSensitivity});", null
                            )
                        }
                        EyeGesturesOverlay(
                            enabled = eyeSettings.eyeControlEnabled,
                            onGaze = { x, y, cal -> viewModel.updateGazeFromEyeGestures(x, y, cal) },
                            onBlink = { viewModel.notifyEyeGesturesBlink() },
                            onStatus = { /* NoseTrackerOverlay already logs */ },
                            lang = settings.language.tag,
                            onReady = { wv ->
                                eyeGesturesWebViewRef = wv
                                wv?.evaluateJavascript(
                                    "window.egSetSensitivity && window.egSetSensitivity(${settings.noseSensitivity});", null
                                )
                            },
                            modifier = Modifier
                                .requiredSize(2.dp)
                                .alpha(0.01f)
                        )
                        // 鼻控游標（覆蓋整個畫面，含底部導覽列）
                        GazeCursorOverlay(eyeState = eyeState, activity = this@MainActivity)
                        BlinkScanOverlay(viewModel = viewModel, eyeState = eyeState)

                        // 錄影時畫面上不再有 Stop 鈕（那顆會被錄進影片，做報告很難看）。
                        // 實體返回鍵當中止出口：看不見，但隨時按得到。
                        val demoRunning by DemoController.active.collectAsState()
                        // 演示會跑好幾分鐘，使用者多半是按下去就走開。螢幕逾時一暗，
                        // 錄下來就是半段黑畫面——而且畫面暗掉後 VirtualDisplay 也拍不到東西。
                        // 演示期間強制保持螢幕恆亮，結束立刻還原（不改使用者的系統設定）。
                        DisposableEffect(demoRunning) {
                            val w = this@MainActivity.window
                            val prevOrientation = this@MainActivity.requestedOrientation
                            if (demoRunning) {
                                w.addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON)
                                // 演示期間也要鎖住螢幕方向。轉一下＝Activity 重建＝
                                // demoScope（rememberCoroutineScope）被取消，整段演示
                                // 無聲無息中斷，而錄影已經錄到一半。何況錄影的
                                // VirtualDisplay 是用開錄當下的長寬建的，轉向之後
                                // 畫面比例也對不上。結束立刻還原，不改使用者的系統設定。
                                this@MainActivity.requestedOrientation =
                                    android.content.pm.ActivityInfo.SCREEN_ORIENTATION_LOCKED
                            }
                            onDispose {
                                w.clearFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON)
                                this@MainActivity.requestedOrientation = prevOrientation
                            }
                        }
                        androidx.activity.compose.BackHandler(enabled = demoRunning) {
                            DemoController.stop()
                            ScreenRecordService.stopRecording(this@MainActivity)
                        }
                        DemoOverlay(onStop = {
                            DemoController.stop()
                            ScreenRecordService.stopRecording(this@MainActivity)
                        })
                        if (showDemoPicker) {
                            DemoPickerDialog(
                                voiceReady = viewModel.demoVoiceReady(),
                                onDismiss = { showDemoPicker = false },
                                onStart = { ids, narrate, record, audio ->
                                    showDemoPicker = false
                                    val act = this@MainActivity
                                    DemoController.start(
                                        scope = demoScope,
                                        ids = ids,
                                        narrate = narrate,
                                        voiceTag = viewModel.demoVoiceTag(),
                                        navigate = { route -> navController.go(route) },
                                        stage = object : DemoController.Stage {
                                            override fun type(text: String) = viewModel.demoTypeFragments(text)
                                            override fun candidates(list: List<String>) = viewModel.demoShowCandidates(list)
                                            override fun pick(index: Int) = viewModel.demoPickCandidate(index)
                                            override fun aacCategory(key: String?) = viewModel.demoAacCategory(key)
                                            override fun aacSentence(ids: List<String>) = viewModel.demoAacSentence(ids)
                                            override fun rehabTarget(sentence: String) = viewModel.demoRehabTarget(sentence)
                                            override fun rehabResult(score: Int, feedback: String, fluency: Int, prosody: Int, heard: String, wrong: List<String>) =
                                                viewModel.demoRehabResult(score, feedback, fluency, prosody, heard, wrong)
                                            override fun context(place: String, seen: List<String>) = viewModel.demoContext(place, seen)
                                            override fun fontScale(scale: Float) { viewModel.demoFontScale(scale) }
                                            override fun highContrast(on: Boolean) { viewModel.demoHighContrast(on) }
                                            override fun restoreDisplay() = viewModel.demoRestoreDisplay()
                                            override fun severity(name: String) { viewModel.demoSeverity(name) }
                                            override fun scrollToResult() = viewModel.demoScrollToResult()
                                            override fun focusOn(target: String) = viewModel.demoFocusOn(target)
                                            override fun focusWasVisible(target: String) = viewModel.demoFocusWasVisible(target)
                                            override fun reconstructing() = viewModel.demoReconstructing()
                                            override fun synthesizing(on: Boolean) = viewModel.demoSynthesizing(on)
                                            override fun press(tag: String?) = viewModel.demoPress(tag)
                                            override fun speakAloud(text: String, done: () -> Unit) {
                                                viewModel.demoSpeakAloud(text, done)
                                            }
                                            override fun crisisOpen(status: String) = viewModel.demoCrisisOpen(status)
                                            override fun crisisSay(who: String, text: String) = viewModel.demoCrisisSay(who, text)
                                            override fun crisisStatus(status: String) = viewModel.demoCrisisStatus(status)
                                            override fun crisisClose() = viewModel.demoCrisisClose()
                                            override fun safetyLock(message: String?) = viewModel.demoSafetyLock(message)
                                            override fun safetyConfirm(text: String?) = viewModel.demoSafetyConfirm(text)
                                            override fun openPanel(key: String?) = viewModel.demoOpenPanel(key)
                                            override fun snapshotSettings() = viewModel.demoSnapshotSettings()
                                            override fun restoreSettings() = viewModel.demoRestoreSettings()
                                            override fun clear() = viewModel.demoClearScreen()
                                        },
                                        prerecord = { line, done -> viewModel.demoPrerecord(line, done) },
                                        prerecordVoice = { line, done -> viewModel.demoPrerecordVoiceSample(line, done) },
                                        speakFallback = { line, done -> viewModel.demoSpeak(line, done) },
                                        onReady = {
                                            if (!record) return@start
                                            ScreenRecordService.startForegroundOnly(act)
                                            val waiter = CompletableDeferred<Pair<Int, Intent>?>()
                                            projectionConsent.value = waiter
                                            val mpm = act.getSystemService(MediaProjectionManager::class.java)
                                            projectionLauncher.launch(mpm.createScreenCaptureIntent())
                                            val granted = waiter.await()
                                            if (granted != null) {
                                                val m = android.util.DisplayMetrics()
                                                @Suppress("DEPRECATION")
                                                act.windowManager.defaultDisplay.getRealMetrics(m)
                                                ScreenRecordService.beginRecording(
                                                    act, granted.first, granted.second,
                                                    m.widthPixels, m.heightPixels, m.densityDpi, audio
                                                )
                                                // 等畫面真的開始寫進檔案才開演。編碼器從啟動到吐出
                                                // 第一張要一兩秒（依機型而異），固定 delay 不是猜太短
                                                // 就是白等；猜太短的話演示開頭連同第一句旁白會被切掉。
                                                kotlinx.coroutines.withTimeoutOrNull(5000) {
                                                    ScreenRecordService.capturing.first { it }
                                                }
                                                kotlinx.coroutines.delay(300)
                                            } else {
                                                ScreenRecordService.stopRecording(act)
                                            }
                                        },
                                        onFinish = { if (record) ScreenRecordService.stopRecording(act) },
                                        onNarrationMissing = { missing, total ->
                                            android.widget.Toast.makeText(
                                                act,
                                                I18n.tr("旁白錄不起來（{n}/{total} 句）：已重試仍失敗。USB 直連最穩；走 Wi-Fi／Tailscale／Colab 時請確認電腦或 Colab 沒有休眠、位址是 9880（不是 9879），然後再試一次——已經錄好的句子會保留，不用重來。")
                                                    .replace("{n}", missing.toString())
                                                    .replace("{total}", total.toString()),
                                                android.widget.Toast.LENGTH_LONG
                                            ).show()
                                        },
                                    )
                                }
                            )
                        }
                    }
            }
          }  // LocalBilingual
                }
    }
}
}

/**
 * 導覽圖示：選中時放大一點點（112%）。顏色變化對色弱、視力退化的人不一定看得出來，
 * 「變大」是第二條線索。時長走 [Motion.Standard]，系統關動畫時 Compose 會直接跳到終值。
 */
@androidx.compose.runtime.Composable
private fun NavIcon(tab: NavTab, selected: Boolean) {
    // 選中時輕跳一下再彈回（減少動態時靜止），與底部液態導覽列同一套動態
    BouncyNavIcon(icon = tab.icon, selected = selected, contentDescription = tab.label)
}

/** 一個一級分頁。底部導覽列與側邊導覽軌共用同一份定義，兩邊不會漂移。 */
private data class NavTab(
    val route: String,
    val icon: androidx.compose.ui.graphics.vector.ImageVector,
    val label: String
)

/** NavController 共用導航設定（popUpTo main + singleTop）*/
private fun androidx.navigation.NavController.go(route: String) {
    navigate(route) {
        popUpTo("main")
        launchSingleTop = true
    }
}
