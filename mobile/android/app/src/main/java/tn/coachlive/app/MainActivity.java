package tn.coachlive.app;

import android.os.Bundle;
import androidx.activity.OnBackPressedCallback;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        // Bouton Retour : la page ferme d'abord ce qui est ouvert (bilan, historique) ; sinon l'app passe en arriere-plan.
        getOnBackPressedDispatcher().addCallback(
            this,
            new OnBackPressedCallback(true) {
                @Override
                public void handleOnBackPressed() {
                    getBridge()
                        .getWebView()
                        .evaluateJavascript("!!(window.CoachBack && window.CoachBack())", (handled) -> {
                            if (!"true".equals(handled)) moveTaskToBack(true);
                        });
                }
            }
        );
    }
}
