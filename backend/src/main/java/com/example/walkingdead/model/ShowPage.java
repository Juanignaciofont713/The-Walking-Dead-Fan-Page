package com.example.demo;

import java.util.List;

public record ShowPage(
        String title,
        String tagline,
        String synopsis,
        List<CharacterSummary> characters
) {}
