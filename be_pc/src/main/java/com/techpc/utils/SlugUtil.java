package com.techpc.utils;

import java.text.Normalizer;
import java.util.Locale;
import java.util.regex.Pattern;

/**
 * Utility class for generating URL-friendly slugs from text.
 * Supports Vietnamese characters and converts them to ASCII equivalents.
 */
public class SlugUtil {

    private static final Pattern NONLATIN = Pattern.compile("[^\\w-]");
    private static final Pattern WHITESPACE = Pattern.compile("[\\s_-]+");
    private static final Pattern DASHES = Pattern.compile("-{2,}");

    /**
     * Generate a slug from the given text.
     * 
     * @param input The input text to convert to slug
     * @return A URL-friendly slug
     */
    public static String generateSlug(String input) {
        if (input == null || input.trim().isEmpty()) {
            return "";
        }

        // Convert to lowercase
        String slug = input.toLowerCase(Locale.ENGLISH);

        // Normalize Vietnamese characters to ASCII
        slug = removeAccents(slug);

        // Replace whitespace and underscores with dashes
        slug = WHITESPACE.matcher(slug).replaceAll("-");

        // Remove non-latin characters
        slug = NONLATIN.matcher(slug).replaceAll("");

        // Replace multiple dashes with single dash
        slug = DASHES.matcher(slug).replaceAll("-");

        // Remove leading and trailing dashes
        slug = slug.replaceAll("^-+|-+$", "");

        return slug;
    }

    /**
     * Remove accents from Vietnamese and other accented characters.
     * 
     * @param input The input text with accents
     * @return Text without accents
     */
    private static String removeAccents(String input) {
        if (input == null) {
            return "";
        }

        // Normalize to NFD (decomposed form)
        String normalized = Normalizer.normalize(input, Normalizer.Form.NFD);

        // Remove diacritical marks
        Pattern pattern = Pattern.compile("\\p{InCombiningDiacriticalMarks}+");
        return pattern.matcher(normalized).replaceAll("");
    }

    /**
     * Check if a slug is valid (not empty and contains only allowed characters).
     * 
     * @param slug The slug to validate
     * @return true if valid, false otherwise
     */
    public static boolean isValidSlug(String slug) {
        if (slug == null || slug.trim().isEmpty()) {
            return false;
        }
        return slug.matches("^[a-z0-9]+(?:-[a-z0-9]+)*$");
    }
}
