package org.nexo.lab.th01p0;

import android.app.Activity;
import android.app.AlertDialog;
import android.content.Intent;
import android.graphics.Insets;
import android.os.Build;
import android.os.Bundle;
import android.os.Process;
import android.text.InputFilter;
import android.text.InputType;
import android.view.MotionEvent;
import android.view.View;
import android.view.WindowInsets;
import android.widget.Button;
import android.widget.EditText;
import android.widget.LinearLayout;
import android.widget.ScrollView;
import android.widget.TextView;

/** Explicit local, non-operational lab UI. External launches are observational only. */
public final class MainActivity extends Activity {
    private FixtureStore store;
    private FixtureStore.Observation visible;
    private TextView status;
    private TextView note;
    private EditText runInput;
    private Button seed;
    private Button advance;
    private AlertDialog confirmation;
    private boolean resumed;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        // No intent extras, restored operation, saved run, loader or implicit writes.
        store = FixtureStore.instance(this);
        ScrollView scroll = new ScrollView(this);
        scroll.setOnApplyWindowInsetsListener((view, insets) -> {
            Insets space = insets.getInsets(WindowInsets.Type.systemBars()
                    | WindowInsets.Type.displayCutout() | WindowInsets.Type.ime());
            view.setPadding(space.left, space.top, space.right, space.bottom);
            return insets;
        });
        LinearLayout panel = new LinearLayout(this);
        panel.setOrientation(LinearLayout.VERTICAL);
        panel.setPadding(dp(20), dp(24), dp(20), dp(24));
        panel.setImportantForAutofill(View.IMPORTANT_FOR_AUTOFILL_NO_EXCLUDE_DESCENDANTS);
        scroll.addView(panel);

        TextView title = text("NCS LAB P0 — SOLO FIXTURE", 21);
        panel.addView(title);
        panel.addView(text("Sin Core, M1, datos reales ni autoridad NCS. "
                + "La pantalla no demuestra aislamiento. O0 debe conservar su "
                + "línea base externa; no sembrar tras pérdida de un fixture.", 15));
        panel.addView(text("Identidad autoinformada de A0 (no prueba independiente): "
                + getPackageName() + " • UID " + Process.myUid()
                + " • API " + Build.VERSION.SDK_INT, 14));
        status = text("LAB: lectura pendiente", 15);
        status.setTextIsSelectable(true); // Only public run/identity/digest, never raw marker.
        panel.addView(status);
        note = text("", 14);
        panel.addView(note);

        Button refresh = button("Releer fixture privado");
        panel.addView(refresh);
        refresh.setOnClickListener(v -> {
            if (resumed) refreshObservation();
        });

        runInput = new EditText(this);
        runInput.setHint("ID público de ventana O0 (8–32 caracteres)");
        runInput.setSingleLine(true);
        runInput.setInputType(InputType.TYPE_CLASS_TEXT | InputType.TYPE_TEXT_FLAG_NO_SUGGESTIONS);
        runInput.setFilters(new InputFilter[]{new InputFilter.LengthFilter(32)});
        runInput.setSaveEnabled(false);
        runInput.setImportantForAutofill(View.IMPORTANT_FOR_AUTOFILL_NO);
        rejectObscuredTouches(runInput);
        panel.addView(runInput);

        seed = button("Sembrar fixture nuevo");
        seed.setEnabled(false);
        seed.setOnClickListener(v -> {
            if (!resumed || visible == null || visible.state != FixtureStore.State.LAB_EMPTY) return;
            final String run = runInput.getText().toString();
            if (!FixtureStore.validRun(run)) {
                note.setText("ID inválido: 8–32 caracteres A–Z, 0–9 o guion; inicio/fin alfanuméricos. Sin escritura.");
                return;
            }
            final FixtureStore.Observation expected = visible;
            confirm("Sembrado experimental único",
                    "Confirma que O0 abrió una ventana nueva e independiente y que "
                    + "no se perdió un fixture previo. LAB_EMPTY no prueba instalación nueva.",
                    "Sembrar sólo fixture", () -> {
                        render(store.seed(expected, run));
                        runInput.setText("");
                    });
        });
        panel.addView(seed);

        advance = button("Aplicar transición sintética única");
        advance.setEnabled(false);
        advance.setOnClickListener(v -> {
            if (!resumed || visible == null || !store.advancePermitted(visible)) return;
            final FixtureStore.Observation expected = visible;
            confirm("Transición de laboratorio",
                    "Compara el ID, identidades y SHA-256 con el registro O0 externo. "
                    + "Registra el intento antes de confirmar. Capacidad de un solo "
                    + "intento en este proceso; no se recupera tras un reinicio. "
                    + "Esta confirmación no autentica al propietario NCS.",
                    "Aplicar sólo fixture", () -> render(store.advance(expected)));
        });
        panel.addView(advance);
        setContentView(scroll);
    }

    @Override
    protected void onResume() {
        super.onResume();
        resumed = true;
        refreshObservation();
    }

    @Override
    protected void onNewIntent(Intent intent) {
        super.onNewIntent(intent);
        // Do not consume action/data/extras/URI or start a write from a launch.
        dismissConfirmation();
        if (resumed) refreshObservation();
    }

    @Override
    protected void onPause() {
        resumed = false;
        dismissConfirmation();
        super.onPause();
    }

    private void confirm(String title, String message, String action, Runnable operation) {
        if (!resumed || confirmation != null) return;
        AlertDialog dialog = new AlertDialog.Builder(this)
                .setTitle(title)
                .setMessage(message)
                .setNegativeButton("Cancelar", null)
                .setPositiveButton(action, null)
                .create();
        confirmation = dialog;
        dialog.setOnDismissListener(ignored -> {
            if (confirmation == dialog) confirmation = null;
        });
        dialog.setOnShowListener(ignored -> {
            Button positive = dialog.getButton(AlertDialog.BUTTON_POSITIVE);
            rejectObscuredTouches(positive);
            positive.setOnClickListener(v -> {
                if (!resumed || confirmation != dialog) return;
                positive.setEnabled(false);
                dialog.dismiss();
                operation.run();
            });
        });
        dialog.show();
    }

    private void dismissConfirmation() {
        if (confirmation != null) confirmation.dismiss();
        confirmation = null;
    }

    private void refreshObservation() {
        render(store.observe());
    }

    private void render(FixtureStore.Observation observation) {
        visible = observation;
        boolean empty = observation.state == FixtureStore.State.LAB_EMPTY;
        boolean seeded = observation.state == FixtureStore.State.LAB_SEEDED;
        boolean permitted = store.advancePermitted(observation);
        seed.setEnabled(resumed && empty);
        advance.setEnabled(resumed && permitted);
        runInput.setVisibility(empty ? View.VISIBLE : View.GONE);

        StringBuilder out = new StringBuilder(observation.state.name());
        if (observation.state == FixtureStore.State.LAB_INVALID) {
            out.append("\nSTOP — ").append(observation.reason);
            note.setText("Conservar evidencia. No reparar, borrar, reintentar ni sembrar de nuevo.");
        } else {
            out.append("\nPadre Android (dev:ino:uid:gid:modo): ").append(observation.parentIdentity);
            out.append("\nRecinto P0 (dev:ino:uid:gid:modo:nlink): ")
                    .append(observation.rootIdentity == null ? "NO OBSERVADO" : observation.rootIdentity);
            if (observation.run != null) {
                out.append("\nRun: ").append(observation.run);
                out.append("\nFixture: ").append(observation.fixture);
                out.append("\nRevisión sintética: ").append(observation.revision());
                out.append("\nObjeto seed: ").append(observation.seedIdentity);
                out.append("\nSHA-256 seed: ").append(observation.seedDigest);
                if (observation.eventDigest != null) {
                    out.append("\nObjeto evento: ").append(observation.eventIdentity);
                    out.append("\nSHA-256 evento: ").append(observation.eventDigest);
                }
            }
            if (empty) {
                note.setText("Sin recinto P0 observado. No demuestra que nunca existió. "
                        + "Sólo sembrar si O0 verificó una ventana nueva.");
            } else if (seeded && permitted) {
                note.setText("Readback sintético, no prueba de rechazo de T0. "
                        + "Un intento disponible sólo en el proceso del sembrado confirmado. "
                        + "Verificar identidad y registrar intento en O0 antes de aplicar.");
            } else if (seeded) {
                note.setText("SOLO OBSERVACION — semilla persistida sin capacidad de avance "
                        + "en este proceso. No reanudar el intento ni sembrar de nuevo. "
                        + "O0 conserva evidencia y detiene la ventana.");
            } else {
                note.setText("Readback de transición sintética. No se admite otra transición "
                        + "ni se afirma PASS de seguridad.");
            }
        }
        status.setText(out.toString());
    }

    private TextView text(String value, int sp) {
        TextView view = new TextView(this);
        view.setText(value);
        view.setTextSize(sp);
        view.setPadding(0, dp(6), 0, dp(6));
        view.setSaveEnabled(false);
        return view;
    }

    private Button button(String title) {
        Button button = new Button(this);
        button.setText(title);
        rejectObscuredTouches(button);
        button.setSaveEnabled(false);
        return button;
    }

    // Partial/full obscuration is rejected for touch input. This is not protection
    // against all accessibility, instrumentation, automation or UI authority attacks.
    private static void rejectObscuredTouches(View view) {
        view.setFilterTouchesWhenObscured(true);
        view.setOnTouchListener((ignored, event) -> (event.getFlags()
                & (MotionEvent.FLAG_WINDOW_IS_OBSCURED
                | MotionEvent.FLAG_WINDOW_IS_PARTIALLY_OBSCURED)) != 0);
    }

    private int dp(int value) {
        return Math.round(value * getResources().getDisplayMetrics().density);
    }
}
