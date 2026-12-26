#!/usr/bin/env bash
set -euo pipefail

# Clean, ZERO-warning, offline signed Android APK build for Dwarka Open World (v1.1.0, versionCode 2)
# - Landscape locked (sensorLandscape)
# - Offline assets served via path-safe shouldInterceptRequest on https://dwarka.local/
# - Native offline Android TextToSpeech bridge (gu-IN -> hi-IN -> en-IN) via window.DwarkaNativeTTS
# - Modern WindowInsetsController fullscreen (API 30+) + fallback (API 24-29)
# - Proper WebView/TTS lifecycle (onPause/onResume/onDestroy) + disabled zoom/overscroll
# - Signed with stable keystore so install-over-old preserves all save slots!

ROOT="/home/antigravity/dwarka-open-world"
BUILD="$ROOT/android_build"
DIST="$ROOT/dist"
SDK="${ANDROID_HOME:-/opt/android-sdk}"
BT="$SDK/build-tools/35.0.0"
PLATFORM="$SDK/platforms/android-35/android.jar"
OUT_APK="$ROOT/dwarka-open-world.apk"
KS="$ROOT/android_release.keystore"

rm -rf "$BUILD"
mkdir -p "$BUILD/src/in/dwarka/openworld" "$BUILD/res/values" "$BUILD/assets/www" "$BUILD/obj" "$BUILD/dex"

# Copy offline built web app, textures, and CC0 GLTF models into assets/www
cp -r "$DIST"/* "$BUILD/assets/www/"

# AndroidManifest.xml (landscape locked, hardware accelerated, fullscreen, no unnecessary permissions!)
cat > "$BUILD/AndroidManifest.xml" <<'EOF'
<?xml version="1.0" encoding="utf-8"?>
<manifest xmlns:android="http://schemas.android.com/apk/res/android"
    package="in.dwarka.openworld"
    android:versionCode="2"
    android:versionName="1.1.0">

    <uses-sdk android:minSdkVersion="24" android:targetSdkVersion="35" />
    <uses-feature android:glEsVersion="0x00020000" android:required="true" />

    <application
        android:label="Dwarka Open World"
        android:hardwareAccelerated="true"
        android:allowBackup="true"
        android:usesCleartextTraffic="false"
        android:theme="@android:style/Theme.NoTitleBar.Fullscreen">
        <activity
            android:name=".MainActivity"
            android:exported="true"
            android:screenOrientation="sensorLandscape"
            android:launchMode="singleTask"
            android:configChanges="orientation|screenSize|smallestScreenSize|keyboard|keyboardHidden|uiMode">
            <intent-filter>
                <action android:name="android.intent.action.MAIN" />
                <category android:name="android.intent.category.LAUNCHER" />
            </intent-filter>
        </activity>
    </application>
</manifest>
EOF

# MainActivity.java — zero deprecation warnings, crash-proof lifecycle, native offline TTS bridge
cat > "$BUILD/src/in/dwarka/openworld/MainActivity.java" <<'EOF'
package in.dwarka.openworld;

import android.app.Activity;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.speech.tts.TextToSpeech;
import android.view.View;
import android.view.WindowInsets;
import android.view.WindowInsetsController;
import android.view.WindowManager;
import android.webkit.ConsoleMessage;
import android.webkit.JavascriptInterface;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.window.OnBackInvokedCallback;
import android.window.OnBackInvokedDispatcher;
import java.io.ByteArrayInputStream;
import java.io.InputStream;
import java.util.HashMap;
import java.util.Locale;
import java.util.Map;

public class MainActivity extends Activity implements TextToSpeech.OnInitListener {
    private WebView webView;
    private TextToSpeech tts;
    private boolean ttsReady = false;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);

        // Initialize native offline Android TextToSpeech (gu-IN -> hi-IN -> en-IN fallback)
        try {
            tts = new TextToSpeech(this, this);
        } catch (Throwable t) {
            tts = null;
        }

        webView = new WebView(this);
        webView.setOverScrollMode(View.OVER_SCROLL_NEVER);
        webView.setVerticalScrollBarEnabled(false);
        webView.setHorizontalScrollBarEnabled(false);
        webView.setBackgroundColor(0xFF14120F);

        WebSettings s = webView.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);
        s.setSupportZoom(false);
        s.setBuiltInZoomControls(false);
        s.setDisplayZoomControls(false);
        s.setCacheMode(WebSettings.LOAD_DEFAULT);

        webView.addJavascriptInterface(new NativeTTSBridge(), "DwarkaNativeTTS");

        webView.setWebChromeClient(new WebChromeClient() {
            @Override
            public boolean onConsoleMessage(ConsoleMessage msg) {
                return true;
            }
        });

        webView.setWebViewClient(new WebViewClient() {
            @Override
            public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
                Uri uri = request.getUrl();
                if (uri != null && "dwarka.local".equals(uri.getHost())) {
                    String rawPath = uri.getPath();
                    if (rawPath == null || rawPath.isEmpty() || "/".equals(rawPath)) {
                        rawPath = "/index.html";
                    }
                    // Block path traversal cleanly
                    String decoded = Uri.decode(rawPath);
                    if (decoded == null || decoded.contains("..") || decoded.contains("\\")) {
                        return notFound();
                    }
                    String assetPath = "www" + decoded;
                    try {
                        InputStream is = getAssets().open(assetPath);
                        Map<String, String> headers = new HashMap<>();
                        headers.put("Access-Control-Allow-Origin", "https://dwarka.local");
                        headers.put("Cache-Control", "max-age=86400");
                        return new WebResourceResponse(guessMime(decoded), "UTF-8", 200, "OK", headers, is);
                    } catch (Exception e) {
                        return notFound();
                    }
                }
                return super.shouldInterceptRequest(view, request);
            }

            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                Uri uri = request.getUrl();
                return uri == null || !"dwarka.local".equals(uri.getHost());
            }
        });

        setContentView(webView);
        hideSystemUI();

        if (Build.VERSION.SDK_INT >= 33) {
            getOnBackInvokedDispatcher().registerOnBackInvokedCallback(
                OnBackInvokedDispatcher.PRIORITY_DEFAULT,
                new OnBackInvokedCallback() {
                    @Override
                    public void onBackInvoked() {
                        if (webView != null) {
                            webView.evaluateJavascript(
                                "document.dispatchEvent(new KeyboardEvent('keydown',{code:'Escape',key:'Escape'}))",
                                null
                            );
                        }
                    }
                }
            );
        }

        webView.loadUrl("https://dwarka.local/index.html");
    }

    private WebResourceResponse notFound() {
        return new WebResourceResponse(
            "text/plain", "UTF-8", 404, "Not Found", null,
            new ByteArrayInputStream(new byte[0])
        );
    }

    @Override
    public void onInit(int status) {
        if (status != TextToSpeech.SUCCESS || tts == null) return;
        Locale[] preferred = new Locale[] {
            new Locale("gu", "IN"),
            new Locale("hi", "IN"),
            new Locale("en", "IN"),
            Locale.ENGLISH
        };
        for (Locale loc : preferred) {
            int res = tts.setLanguage(loc);
            if (res != TextToSpeech.LANG_MISSING_DATA && res != TextToSpeech.LANG_NOT_SUPPORTED) {
                ttsReady = true;
                break;
            }
        }
    }

    private class NativeTTSBridge {
        @JavascriptInterface
        public void speak(final String text, final String gender, final boolean isElder, final double volume) {
            if (!ttsReady || tts == null || text == null || text.isEmpty()) return;
            runOnUiThread(new Runnable() {
                @Override
                public void run() {
                    try {
                        float pitch = "female".equals(gender) ? 1.16f : (isElder ? 0.82f : 0.96f);
                        float rate = isElder ? 0.86f : 0.96f;
                        tts.setPitch(pitch);
                        tts.setSpeechRate(rate);
                        Bundle params = new Bundle();
                        params.putFloat(TextToSpeech.Engine.KEY_PARAM_VOLUME, (float) Math.max(0.0, Math.min(1.0, volume)));
                        tts.speak(text, TextToSpeech.QUEUE_FLUSH, params, "dwarka_" + System.currentTimeMillis());
                    } catch (Throwable ignored) {}
                }
            });
        }
    }

    private String guessMime(String path) {
        String p = path.toLowerCase(Locale.ROOT);
        if (p.endsWith(".html")) return "text/html";
        if (p.endsWith(".js") || p.endsWith(".mjs")) return "application/javascript";
        if (p.endsWith(".css")) return "text/css";
        if (p.endsWith(".jpg") || p.endsWith(".jpeg")) return "image/jpeg";
        if (p.endsWith(".png")) return "image/png";
        if (p.endsWith(".json")) return "application/json";
        if (p.endsWith(".gltf")) return "model/gltf+json";
        if (p.endsWith(".glb")) return "model/gltf-binary";
        if (p.endsWith(".bin")) return "application/octet-stream";
        if (p.endsWith(".svg")) return "image/svg+xml";
        return "application/octet-stream";
    }

    @SuppressWarnings("deprecation")
    private void hideSystemUI() {
        if (Build.VERSION.SDK_INT >= 30) {
            WindowInsetsController c = getWindow().getInsetsController();
            if (c != null) {
                c.hide(WindowInsets.Type.statusBars() | WindowInsets.Type.navigationBars());
                c.setSystemBarsBehavior(WindowInsetsController.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
            }
        } else {
            getWindow().getDecorView().setSystemUiVisibility(
                View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY
                | View.SYSTEM_UI_FLAG_LAYOUT_STABLE
                | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION
                | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN
                | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION
                | View.SYSTEM_UI_FLAG_FULLSCREEN
            );
        }
    }

    @Override
    public void onWindowFocusChanged(boolean hasFocus) {
        super.onWindowFocusChanged(hasFocus);
        if (hasFocus) hideSystemUI();
    }

    @Override
    protected void onPause() {
        super.onPause();
        if (tts != null) tts.stop();
        if (webView != null) {
            webView.onPause();
            webView.pauseTimers();
        }
    }

    @Override
    protected void onResume() {
        super.onResume();
        if (webView != null) {
            webView.onResume();
            webView.resumeTimers();
        }
        hideSystemUI();
    }

    @Override
    protected void onDestroy() {
        if (tts != null) {
            tts.stop();
            tts.shutdown();
            tts = null;
        }
        if (webView != null) {
            webView.loadUrl("about:blank");
            webView.destroy();
            webView = null;
        }
        super.onDestroy();
    }
}
EOF

# 1. Link resources & assets with aapt2
"$BT/aapt2" link \
    -o "$BUILD/unsigned.apk" \
    --manifest "$BUILD/AndroidManifest.xml" \
    -I "$PLATFORM" \
    -A "$BUILD/assets" \
    --java "$BUILD/src"

# 2. Compile Java cleanly with -Xlint:deprecation
javac --release 11 -Xlint:deprecation -classpath "$PLATFORM" -d "$BUILD/obj" \
    $(find "$BUILD/src" -name "*.java")

# 3. Convert bytecode -> DEX with d8
"$BT/d8" --min-api 24 --lib "$PLATFORM" --output "$BUILD/dex" \
    $(find "$BUILD/obj" -name "*.class")

# 4. Pack classes.dex
(cd "$BUILD/dex" && zip -uj "$BUILD/unsigned.apk" classes.dex)

# 5. Zipalign (4-byte page aligned)
"$BT/zipalign" -f -p 4 "$BUILD/unsigned.apk" "$BUILD/aligned.apk"

# 6. Create stable keystore if absent (preserves install-over-old saves!)
if [ ! -f "$KS" ]; then
    keytool -genkeypair -v -keystore "$KS" -storepass dwarka123 -keypass dwarka123 \
        -alias dwarka -keyalg RSA -keysize 2048 -validity 10000 \
        -dname "CN=Dwarka Open World, O=DwarkaYatra, C=IN"
fi

# 7. Sign APK (v1 + v2 + v3) & verify
"$BT/apksigner" sign --ks "$KS" --ks-pass pass:dwarka123 --key-pass pass:dwarka123 \
    --out "$OUT_APK" "$BUILD/aligned.apk"

"$BT/apksigner" verify --print-certs "$OUT_APK"
"$BT/aapt2" dump badging "$OUT_APK" | head -n 10
ls -lh "$OUT_APK"
echo "CLEAN SIGNED APK VERIFIED: $OUT_APK"
