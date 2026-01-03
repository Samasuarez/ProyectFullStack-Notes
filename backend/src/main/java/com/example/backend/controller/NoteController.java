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

    // Crear nota
    @PostMapping
    public Note create(@RequestBody Note note) {
        return service.create(note);
    }

    // Listar notas activas
    @GetMapping("/active")
    public List<Note> getActive() {
        return service.getActiveNotes();
    }

    // Listar notas archivadas
    @GetMapping("/archived")
    public List<Note> getArchived() {
        return service.getArchivedNotes();
    }

    // Editar nota
    @PutMapping("/{id}")
    public Note update(@PathVariable Long id, @RequestBody Note note) {
        return service.update(id, note);
    }

    // Eliminar nota
    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        service.delete(id);
    }

    // Archivar / desarchivar
    @PatchMapping("/{id}/archive")
    public Note toggleArchive(@PathVariable Long id) {
        return service.toggleArchive(id);
    }
}
