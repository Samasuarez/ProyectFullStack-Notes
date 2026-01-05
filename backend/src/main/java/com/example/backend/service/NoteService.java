package com.example.backend.service;

import com.example.backend.model.Category;
import com.example.backend.model.Note;
import com.example.backend.repository.CategoryRepository;
import com.example.backend.repository.NoteRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class NoteService {

    private final NoteRepository noteRepository;
    private final CategoryRepository categoryRepository;

    public NoteService(NoteRepository noteRepository,
                       CategoryRepository categoryRepository) {
        this.noteRepository = noteRepository;
        this.categoryRepository = categoryRepository;
    }



    public Note create(Note note) {
        return noteRepository.save(note);
    }

    public List<Note> getActiveNotes() {
        return noteRepository.findByArchived(false);
    }

    public List<Note> getArchivedNotes() {
        return noteRepository.findByArchived(true);
    }

    public Note update(Long id, Note updatedNote) {
        Note note = noteRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Note not found"));

        note.setTitle(updatedNote.getTitle());
        note.setContent(updatedNote.getContent());

        return noteRepository.save(note);
    }

    public void delete(Long id) {
        noteRepository.deleteById(id);
    }

    public Note toggleArchive(Long id) {
        Note note = noteRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Note not found"));

        note.setArchived(!note.isArchived());
        return noteRepository.save(note);
    }


    public Note addCategoryToNote(Long noteId, Long categoryId) {
        Note note = noteRepository.findById(noteId)
                .orElseThrow(() -> new RuntimeException("Note not found"));

        Category category = categoryRepository.findById(categoryId)
                .orElseThrow(() -> new RuntimeException("Category not found"));

        note.getCategories().add(category);
        return noteRepository.save(note);
    }

    public Note removeCategoryFromNote(Long noteId, Long categoryId) {
        Note note = noteRepository.findById(noteId)
                .orElseThrow(() -> new RuntimeException("Note not found"));

        Category category = categoryRepository.findById(categoryId)
                .orElseThrow(() -> new RuntimeException("Category not found"));

        note.getCategories().remove(category);
        return noteRepository.save(note);
    }

    public List<Note> findNotesByCategory(Long categoryId) {
        return noteRepository.findByCategories_Id(categoryId);
    }
}

