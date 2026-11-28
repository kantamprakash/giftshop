package com.giftshop.catalog;

import java.util.Arrays;
import java.util.List;

/** Helpers for the pipe-separated list columns. */
final class Pipes {
    private Pipes() {}

    static List<String> split(String value) {
        if (value == null || value.isBlank()) return List.of();
        return Arrays.stream(value.split("\\|")).map(String::trim).filter(s -> !s.isEmpty()).toList();
    }

    static String join(List<String> values) {
        if (values == null) return null;
        return String.join("|", values.stream().map(s -> s.replace("|", "/").trim()).filter(s -> !s.isEmpty()).toList());
    }
}
