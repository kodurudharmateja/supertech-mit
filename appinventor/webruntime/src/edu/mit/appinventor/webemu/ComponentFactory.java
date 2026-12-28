// -*- mode: java; c-basic-offset: 2; -*-
// Copyright 2025 MIT, All rights reserved
// Released under the Apache License, Version 2.0
// http://www.apache.org/licenses/LICENSE-2.0

package edu.mit.appinventor.webemu;

import com.google.appinventor.components.runtime.Button;
import com.google.appinventor.components.runtime.ChatBot;
import com.google.appinventor.components.runtime.CheckBox;
import com.google.appinventor.components.runtime.Clock;
import com.google.appinventor.components.runtime.Component;
import com.google.appinventor.components.runtime.ComponentContainer;
import com.google.appinventor.components.runtime.Image;
import com.google.appinventor.components.runtime.ImageBot;
import com.google.appinventor.components.runtime.Label;
import com.google.appinventor.components.runtime.ListPicker;
import com.google.appinventor.components.runtime.ListView;
import com.google.appinventor.components.runtime.Notifier;
import com.google.appinventor.components.runtime.PasswordTextBox;
import com.google.appinventor.components.runtime.Player;
import com.google.appinventor.components.runtime.Sound;
import com.google.appinventor.components.runtime.SpeechRecognizer;
import com.google.appinventor.components.runtime.TextToSpeech;
import com.google.appinventor.components.runtime.TextBox;
import java.util.HashMap;
import java.util.Map;
import jsinterop.annotations.JsType;

@JsType(namespace = "appinventor")
public class ComponentFactory {
  @FunctionalInterface
  interface ComponentConstructor<T> {
    T create(ComponentContainer parent);
  }
  private static final String RUNTIME_PACKAGE = "com.google.appinventor.components.runtime.";
  private static final Map<String, ComponentConstructor<? extends Component>> LOOKUP = new HashMap<>();

  static {
    LOOKUP.put("Button", Button::new);
    LOOKUP.put("ChatBot", ChatBot::new);
    LOOKUP.put("CheckBox", CheckBox::new);
    LOOKUP.put("Clock", Clock::new);
    LOOKUP.put("Image", Image::new);
    LOOKUP.put("ImageBot", ImageBot::new);
    LOOKUP.put("Label", Label::new);
    LOOKUP.put("ListPicker", ListPicker::new);
    LOOKUP.put("ListView", ListView::new);
    LOOKUP.put("Notifier", Notifier::new);
    LOOKUP.put("PasswordTextBox", PasswordTextBox::new);
    LOOKUP.put("Player", Player::new);
    LOOKUP.put("Sound", Sound::new);
    LOOKUP.put("SpeechRecognizer", SpeechRecognizer::new);
    LOOKUP.put("TextToSpeech", TextToSpeech::new);
    LOOKUP.put("TextBox", TextBox::new);
  }

  /** Returns the name of the component's type, such as Button. */
  public static String typeName(Component component) {
    if (component instanceof Screen1) {
      return "Form";
    }
    String name = component.getClass().getName();
    return name.substring(name.lastIndexOf('.') + 1);
  }

  /** Returns whether the emulator can create the given component type. */
  public static boolean isSupported(String type) {
    return LOOKUP.containsKey(shortName(type));
  }

  private static String shortName(String type) {
    return type.startsWith(RUNTIME_PACKAGE) ? type.substring(RUNTIME_PACKAGE.length()) : type;
  }

  public static Component create(ComponentContainer parent, String type) {
    ComponentConstructor<? extends Component> constructor = LOOKUP.get(shortName(type));
    if (constructor == null) {
      throw new IllegalArgumentException("Unsupported component type: " + type);
    }
    return constructor.create(parent);
  }
}
