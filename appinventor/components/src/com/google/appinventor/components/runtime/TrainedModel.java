// -*- mode: java; c-basic-offset: 2; -*-
// Copyright 2026 AppLab
// Released under the Apache License, Version 2.0
// http://www.apache.org/licenses/LICENSE-2.0

package com.google.appinventor.components.runtime;

import android.annotation.SuppressLint;
import android.util.Log;
import android.webkit.JavascriptInterface;
import android.webkit.WebResourceResponse;
import android.webkit.WebView;
import android.webkit.WebViewClient;

import com.google.appinventor.components.annotations.Asset;
import com.google.appinventor.components.annotations.DesignerComponent;
import com.google.appinventor.components.annotations.DesignerProperty;
import com.google.appinventor.components.annotations.PropertyCategory;
import com.google.appinventor.components.annotations.SimpleEvent;
import com.google.appinventor.components.annotations.SimpleFunction;
import com.google.appinventor.components.annotations.SimpleObject;
import com.google.appinventor.components.annotations.SimpleProperty;
import com.google.appinventor.components.annotations.UsesAssets;
import com.google.appinventor.components.common.ComponentCategory;
import com.google.appinventor.components.common.PropertyTypeConstants;
import com.google.appinventor.components.common.YaVersion;
import com.google.appinventor.components.runtime.util.ErrorMessages;
import com.google.appinventor.components.runtime.util.MediaUtil;
import com.google.appinventor.components.runtime.util.YailDictionary;
import com.google.appinventor.components.runtime.util.YailList;

import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;

import java.io.ByteArrayInputStream;
import java.io.IOException;
import java.io.InputStream;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

/**
 * ![TrainedModel icon](images/trainedModel.png)
 *
 * A non-visible component that uses a model you trained in
 * [AI Studio](https://ailab.superteacher.in/). It tells you which of your classes a picture or a
 * sound belongs to.
 *
 * In AI Studio, train an Image, Audio or Pose project and choose Export Model. Upload the ZIP file
 * to your app and select it in the [`Model`](#TrainedModel.Model) property. Then call
 * [`ClassifyPicture`](#TrainedModel.ClassifyPicture) or
 * [`ClassifySound`](#TrainedModel.ClassifySound), and use the answer in the
 * [`GotClassification`](#TrainedModel.GotClassification) event.
 *
 * The model runs on the phone. It needs no internet, and pictures and sounds are not sent anywhere.
 *
 * @internaldoc
 * The model runs in a hidden WebView, with the same code as in Test in Web. See lib/aimodel.
 */
@DesignerComponent(version = YaVersion.TRAINEDMODEL_COMPONENT_VERSION,
    category = ComponentCategory.EXPERIMENTAL,
    description = "A non-visible component that uses a model you trained in AI Studio "
        + "(https://ailab.superteacher.in/) to tell which class a picture or sound belongs to.",
    iconName = "images/trainedModel.png",
    nonVisible = true,
    androidMinSdk = 21)
@SimpleObject
@UsesAssets(fileNames = "aimodel.html, aimodel.js, aimodel-image.json, aimodel-image.bin, "
    + "aimodel-audio.json, aimodel-audio.bin, aimodel-pose.json, aimodel-pose.bin, "
    + "aimodel.js.LEGAL.txt")
public class TrainedModel extends AndroidNonvisibleComponent
    implements OnDestroyListener, Deleteable {

  private static final String LOG_TAG = TrainedModel.class.getSimpleName();

  /** The address of the hidden page. Nothing is loaded from the network: see {@link Client}. */
  private static final String HOST = "https://aimodel.invalid/";
  private static final String ASSET_PREFIX = "aimodel";
  private static final String INPUT_PREFIX = "input/";

  private WebView webView;
  private boolean pageReady = false;
  /** Calls that wait until the page has loaded. */
  private final List<String> waiting = new ArrayList<>();
  /** The files that the page may read, by number. The page reads each of them once. */
  private final Map<String, String> inputs = new HashMap<>();
  private int lastInput = 0;

  private String model = "";
  private int modelNumber = 0;
  private String modelType = "";
  private List<String> classNames = new ArrayList<>();

  /**
   * Creates a new TrainedModel component.
   *
   * @param container the container that the component is placed in
   */
  public TrainedModel(ComponentContainer container) {
    super(container.$form());
    form.registerForOnDestroy(this);
  }

  // region Properties

  /**
   * The ZIP file that you exported from AI Studio.
   *
   * @param model the name of the file
   */
  @DesignerProperty(editorType = PropertyTypeConstants.PROPERTY_TYPE_ASSET)
  @SimpleProperty(category = PropertyCategory.BEHAVIOR)
  public void Model(@Asset String model) {
    this.model = model == null ? "" : model;
    modelNumber++;
    modelType = "";
    classNames = new ArrayList<>();
    if (this.model.isEmpty()) {
      run("closeModel()");
    } else {
      run("openModel(" + modelNumber + ", " + quote(addInput(this.model)) + ")");
    }
  }

  @SimpleProperty(description = "The ZIP file that you exported from AI Studio.")
  public String Model() {
    return model;
  }

  @SimpleProperty(description = "The kind of model: Image, Audio or Pose. It is empty until the "
      + "ModelReady event.")
  public String ModelType() {
    return modelType;
  }

  @SimpleProperty(description = "The names of the classes that the model can tell apart. The list "
      + "is empty until the ModelReady event.")
  public YailList ClassNames() {
    return YailList.makeList(classNames);
  }

  // endregion

  // region Methods

  /**
   * Finds the class of a picture, with an Image or Pose model. The answer arrives in the
   * [`GotClassification`](#TrainedModel.GotClassification) event.
   *
   * @param picture the file name of the picture, such as the one from the Camera component
   */
  @SimpleFunction
  public void ClassifyPicture(@Asset String picture) {
    classify("ClassifyPicture", picture, false);
  }

  /**
   * Finds the class of a sound, with an Audio model. Only the first second of the sound is used.
   * The answer arrives in the [`GotClassification`](#TrainedModel.GotClassification) event.
   *
   * @param sound the file name of the sound, such as the one from the SoundRecorder component
   */
  @SimpleFunction
  public void ClassifySound(@Asset String sound) {
    classify("ClassifySound", sound, true);
  }

  private void classify(String method, String file, boolean sound) {
    if (model.isEmpty()) {
      reportError(method, "Choose a model in the Model property first.");
      return;
    }
    run("classify(" + quote(method) + ", " + quote(file) + ", " + quote(addInput(file)) + ", "
        + sound + ")");
  }

  // endregion

  // region Events

  /**
   * The model is loaded. From now on, [`ModelType`](#TrainedModel.ModelType) and
   * [`ClassNames`](#TrainedModel.ClassNames) have their values. You do not have to wait for this
   * event before you classify something.
   */
  @SimpleEvent
  public void ModelReady() {
    EventDispatcher.dispatchEvent(this, "ModelReady");
  }

  /**
   * The model has an answer for a picture or sound.
   *
   * @param file the picture or sound that was classified
   * @param className the class that fits best
   * @param confidence how sure the model is, from 0 to 100
   * @param allConfidences a dictionary with the confidence for each class name
   */
  @SimpleEvent
  public void GotClassification(String file, String className, double confidence,
      YailDictionary allConfidences) {
    EventDispatcher.dispatchEvent(this, "GotClassification", file, className, confidence,
        allConfidences);
  }

  private void reportError(String method, String message) {
    form.dispatchErrorOccurredEvent(this, method, ErrorMessages.ERROR_TRAINEDMODEL_FAILED, message);
  }

  // endregion

  // region The hidden page

  private String addInput(String path) {
    String number = String.valueOf(++lastInput);
    synchronized (inputs) {
      inputs.put(number, path);
    }
    return HOST + INPUT_PREFIX + number;
  }

  private static String quote(String text) {
    // JSON allows these two characters in text, but older versions of JavaScript do not.
    return JSONObject.quote(text).replace("\u2028", "\\u2028").replace("\u2029", "\\u2029");
  }

  /** Runs JavaScript in the page, once it has loaded. */
  private void run(String script) {
    if (webView == null) {
      startPage();
    }
    if (pageReady) {
      webView.evaluateJavascript(script, null);
    } else {
      waiting.add(script);
    }
  }

  @SuppressLint("SetJavaScriptEnabled")
  private void startPage() {
    pageReady = false;
    webView = new WebView(form);
    webView.getSettings().setJavaScriptEnabled(true);
    webView.getSettings().setAllowFileAccess(false);
    webView.getSettings().setAllowContentAccess(false);
    webView.setWebViewClient(new Client());
    webView.addJavascriptInterface(new Answers(webView), "AppLabModel");
    webView.loadUrl(HOST + "aimodel.html");
  }

  private void stopPage() {
    if (webView != null) {
      webView.destroy();
      webView = null;
    }
    pageReady = false;
    waiting.clear();
    synchronized (inputs) {
      inputs.clear();
    }
  }

  /** Serves the page its files. Every other address is refused. */
  private class Client extends WebViewClient {
    @Override
    @SuppressWarnings("deprecation")  // The newer method calls this one by default.
    public WebResourceResponse shouldInterceptRequest(WebView view, String url) {
      String name = url.startsWith(HOST) ? url.substring(HOST.length()) : "";
      try {
        if (name.startsWith(INPUT_PREFIX)) {
          String path;
          synchronized (inputs) {
            path = inputs.remove(name.substring(INPUT_PREFIX.length()));
          }
          if (path != null) {
            return respond("application/octet-stream", MediaUtil.openMedia(form, path));
          }
        } else if (name.startsWith(ASSET_PREFIX) && !name.contains("/")) {
          String type = name.endsWith(".html") ? "text/html"
              : name.endsWith(".js") ? "text/javascript" : "application/octet-stream";
          return respond(type, form.getAssets().open(name));
        }
      } catch (IOException | RuntimeException e) {
        Log.w(LOG_TAG, "Could not read " + name, e);
      }
      return new WebResourceResponse("text/plain", "utf-8", 404, "Not Found",
          new HashMap<String, String>(), new ByteArrayInputStream(new byte[0]));
    }

    private WebResourceResponse respond(String type, InputStream data) {
      return new WebResourceResponse(type, "utf-8", data);
    }

    @Override
    @SuppressWarnings("deprecation")
    public boolean shouldOverrideUrlLoading(WebView view, String url) {
      return true;
    }
  }

  /** Called by the page, on a thread of the WebView. */
  private class Answers {
    private final WebView source;

    Answers(WebView source) {
      this.source = source;
    }

    /** Runs the action on the UI thread, unless the page was closed in the meantime. */
    private void post(final Runnable action) {
      form.runOnUiThread(new Runnable() {
        @Override
        public void run() {
          if (source == webView) {
            action.run();
          }
        }
      });
    }

    @JavascriptInterface
    public void pageReady() {
      post(new Runnable() {
        @Override
        public void run() {
          pageReady = true;
          for (String script : waiting) {
            webView.evaluateJavascript(script, null);
          }
          waiting.clear();
        }
      });
    }

    @JavascriptInterface
    public void modelReady(final int number, final String type, final String labels) {
      post(new Runnable() {
        @Override
        public void run() {
          if (number != modelNumber) {
            return;  // Another model was chosen in the meantime.
          }
          try {
            classNames = toList(new JSONArray(labels));
          } catch (JSONException e) {
            Log.e(LOG_TAG, "Unexpected class names", e);
            return;
          }
          modelType = type;
          ModelReady();
        }
      });
    }

    @JavascriptInterface
    public void classified(final String file, final String labels, final String percentages) {
      post(new Runnable() {
        @Override
        public void run() {
          YailDictionary all = new YailDictionary();
          String best = "";
          double bestPercentage = -1;
          try {
            List<String> names = toList(new JSONArray(labels));
            JSONArray values = new JSONArray(percentages);
            for (int i = 0; i < names.size(); i++) {
              double value = values.getDouble(i);
              all.put(names.get(i), value);
              if (value > bestPercentage) {
                best = names.get(i);
                bestPercentage = value;
              }
            }
          } catch (JSONException e) {
            Log.e(LOG_TAG, "Unexpected answer", e);
            return;
          }
          GotClassification(file, best, bestPercentage, all);
        }
      });
    }

    @JavascriptInterface
    public void failed(final String method, final String message) {
      post(new Runnable() {
        @Override
        public void run() {
          reportError(method, message);
        }
      });
    }

    private List<String> toList(JSONArray array) throws JSONException {
      List<String> list = new ArrayList<>();
      for (int i = 0; i < array.length(); i++) {
        list.add(array.getString(i));
      }
      return list;
    }
  }

  // endregion

  @Override
  public void onDestroy() {
    stopPage();
  }

  @Override
  public void onDelete() {
    stopPage();
  }
}
