package com.quran.app;

import android.os.Bundle;
import android.webkit.WebView;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    
    @Override
    public void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
    }
    
    @Override
    public void onBackPressed() {
        // Get the WebView from the bridge
        WebView webView = getBridge().getWebView();
        
        // Check if WebView can go back
        if (webView != null && webView.canGoBack()) {
            // Go back in WebView history
            webView.goBack();
        } else {
            // No more history, allow app to close
            super.onBackPressed();
        }
    }
}
