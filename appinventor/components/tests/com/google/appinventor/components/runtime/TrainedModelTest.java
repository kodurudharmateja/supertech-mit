// -*- mode: java; c-basic-offset: 2; -*-
// Copyright 2026 AppLab
// Released under the Apache License, Version 2.0
// http://www.apache.org/licenses/LICENSE-2.0

package com.google.appinventor.components.runtime;

import static org.junit.Assert.assertArrayEquals;
import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertNull;
import static org.junit.Assert.assertTrue;
import static org.robolectric.Shadows.shadowOf;

import android.webkit.WebResourceResponse;
import android.webkit.WebView;

import com.google.appinventor.components.runtime.shadows.ShadowEventDispatcher;
import com.google.appinventor.components.runtime.util.ErrorMessages;
import com.google.appinventor.components.runtime.util.YailDictionary;
import com.google.appinventor.components.runtime.util.YailList;

import org.junit.Before;
import org.junit.Rule;
import org.junit.Test;
import org.junit.rules.TemporaryFolder;
import org.robolectric.util.ReflectionHelpers;
import org.robolectric.util.ReflectionHelpers.ClassParameter;

import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.IOException;
import java.io.InputStream;
import java.nio.file.Files;

/** Tests the Android side of TrainedModel. The page itself does not run in these tests. */
public class TrainedModelTest extends RobolectricTestBase {

  @Rule
  public TemporaryFolder folder = new TemporaryFolder();

  private TrainedModel model;

  @Before
  public void setUp() {
    super.setUp();
    model = new TrainedModel(getForm());
  }

  private WebView page() {
    return ReflectionHelpers.getField(model, "webView");
  }

  private String lastScript() {
    return shadowOf(page()).getLastEvaluatedJavascript();
  }

  /** Does what the page does when it calls AppLabModel. */
  private void answer(String method, ClassParameter<?>... args) {
    Object answers = shadowOf(page()).getJavascriptInterface("AppLabModel");
    ReflectionHelpers.callInstanceMethod(answers, method, args);
    runAllEvents();
  }

  private static ClassParameter<String> text(String value) {
    return ClassParameter.from(String.class, value);
  }

  private void modelReady(int number, String type, String labels) {
    answer("modelReady", ClassParameter.from(int.class, number), text(type), text(labels));
  }

  private String chooseModel() throws IOException {
    File file = folder.newFile();
    Files.write(file.toPath(), new byte[] {1, 2, 3});
    model.Model(file.getAbsolutePath());
    return file.getAbsolutePath();
  }

  @Test
  @SuppressWarnings("deprecation")
  public void testPageReadsTheModelOnce() throws IOException {
    String path = chooseModel();
    assertEquals(path, model.Model());
    assertNull("Nothing may run before the page has loaded", lastScript());
    answer("pageReady");
    String url = "https://aimodel.invalid/input/1";
    assertEquals("openModel(1, \"" + url + "\")", lastScript().replace("\\/", "/"));

    WebResourceResponse response =
        shadowOf(page()).getWebViewClient().shouldInterceptRequest(page(), url);
    ByteArrayOutputStream data = new ByteArrayOutputStream();
    try (InputStream in = response.getData()) {
      for (int b = in.read(); b >= 0; b = in.read()) {
        data.write(b);
      }
    }
    assertArrayEquals(new byte[] {1, 2, 3}, data.toByteArray());
    assertEquals(404, shadowOf(page()).getWebViewClient().shouldInterceptRequest(page(), url)
        .getStatusCode());
  }

  @Test
  @SuppressWarnings("deprecation")
  public void testOtherAddressesAreRefused() throws IOException {
    chooseModel();
    for (String url : new String[] {"https://example.com/", "https://aimodel.invalid/Image.zip",
        "https://aimodel.invalid/aimodel/../secret", "file:///etc/hosts"}) {
      assertEquals(url, 404, shadowOf(page()).getWebViewClient()
          .shouldInterceptRequest(page(), url).getStatusCode());
    }
  }

  @Test
  public void testModelReady() throws IOException {
    chooseModel();
    modelReady(1, "Image", "[\"cat\", \"dog\"]");
    ShadowEventDispatcher.assertEventFired(model, "ModelReady");
    assertEquals("Image", model.ModelType());
    assertEquals(YailList.makeList(new String[] {"cat", "dog"}), model.ClassNames());
  }

  @Test
  public void testAnswerOfAnEarlierModelIsIgnored() throws IOException {
    chooseModel();
    chooseModel();
    modelReady(1, "Image", "[\"cat\", \"dog\"]");
    ShadowEventDispatcher.assertEventNotFired(model, "ModelReady");
    assertEquals("", model.ModelType());
  }

  @Test
  public void testGotClassification() throws IOException {
    chooseModel();
    answer("classified", text("photo.png"), text("[\"cat\", \"dog\"]"), text("[20.5, 79.5]"));
    YailDictionary all = new YailDictionary();
    all.put("cat", 20.5);
    all.put("dog", 79.5);
    ShadowEventDispatcher.assertEventFired(model, "GotClassification", "photo.png", "dog", 79.5,
        all);
  }

  @Test
  public void testMissingModel() {
    model.ClassifyPicture("photo.png");
    ShadowEventDispatcher.assertErrorOccurred(ErrorMessages.ERROR_TRAINEDMODEL_FAILED);
  }

  @Test
  public void testFailure() throws IOException {
    chooseModel();
    answer("failed", text("ClassifyPicture"), text("The picture could not be read."));
    ShadowEventDispatcher.assertErrorOccurred(ErrorMessages.ERROR_TRAINEDMODEL_FAILED);
  }

  @Test
  public void testDelete() throws IOException {
    chooseModel();
    WebView page = page();
    model.onDelete();
    assertTrue(shadowOf(page).wasDestroyCalled());
    assertNull(page());
  }
}
