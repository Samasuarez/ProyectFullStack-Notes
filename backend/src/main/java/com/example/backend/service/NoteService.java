package com.example.backend.service;

import com.example.backend.model.Note;
import com.example.backend.repository.NoteRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class NoteService {

    private final NoteRepository repository;

    public NoteService(NoteRepository repository) {
        this.repository = repository;
    }

    public Note create(Note note) {
        return repository.save(note);
    }

    public List<Note> getActiveNotes() {
        return repository.findByArchived(false);
    }

    public List<Note> getArchivedNotes() {
        return repository.findByArchived(true);
    }

    public Note update(Long id, Note updatedNote) {
        Note note = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Note not found"));

        note.setTitle(updatedNote.getTitle());
        note.setContent(updatedNote.getContent());

        return repository.save(note);
    }

    public void delete(Long id) {
        repository.deleteById(id);
    }

    public Note toggleArchive(Long id) {
        Note note = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Note not found"));

        note.setArchived(!note.isArchived());
        return repository.save(note);
    }
}
