package com.example.demo;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = {"http://localhost:5173", "http://127.0.0.1:5173"})
public class WalkingDeadController {

    @GetMapping("/show")
    public ShowPage show() {
        return new ShowPage(
                "The Walking Dead",
                "Fight the dead. Fear the living.",
                """
                        Sheriff Rick Grimes wakes from a coma into a world overrun by walkers. \
                        Survivors band together as they face threats from the undead—and from each other.
                        """.trim(),
                List.of(
                        new CharacterSummary("Rick Grimes", "Former sheriff; group leader", "Alive (early series)"),
                        new CharacterSummary("Daryl Dixon", "Hunter and tracker", "Fan favorite"),
                        new CharacterSummary("Michonne", "Sword-wielding survivor", "Strategic fighter"),
                        new CharacterSummary("Negan", "Antagonist turned complicated ally", "Complex arc")
                )
        );
    }
}
