package com.example.backend.controller;

import com.example.backend.model.Note;
import com.example.backend.service.NoteService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/notes")
@CrossOrigin
public class NoteController {

    private final NoteService service;

    public NoteController(NoteService service) {
        this.service = service;
    }

    @PostMapping("/_post-test")
    public String postTest() {
        return "POST WORKS";
    }
    @PostMapping
    public Note create(@RequestBody Note note) {
        return service.create(note);
    }

    @GetMapping("/active")
    public List<Note> getActive() {
        return service.getActiveNotes();
    }

    @GetMapping("/archived")
    public List<Note> getArchived() {
        return service.getArchivedNotes();
    }

    @PutMapping("/{id}")
    public Note update(@PathVariable Long id, @RequestBody Note note) {
        return service.update(id, note);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        service.delete(id);
    }

    @PatchMapping("/{id}/archive")
    public Note toggleArchive(@PathVariable Long id) {
        return service.toggleArchive(id);
    }

    @PostMapping("/{noteId}/categories/{categoryId}")
    public Note addCategoryToNote(
            @PathVariable Long noteId,
            @PathVariable Long categoryId
    ) {
        return service.addCategoryToNote(noteId, categoryId);
    }

    @DeleteMapping("/{noteId}/categories/{categoryId}")
    public Note removeCategoryFromNote(
            @PathVariable Long noteId,
            @PathVariable Long categoryId
    ) {
        return service.removeCategoryFromNote(noteId, categoryId);
    }

    @GetMapping("/by-category/{categoryId}")
    public List<Note> getNotesByCategory(@PathVariable Long categoryId) {
        return service.findNotesByCategory(categoryId);
    }
}
