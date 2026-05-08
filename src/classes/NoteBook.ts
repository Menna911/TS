import { Note } from './Note';

export class NoteBook {
    
    private notes: Note[] = [];

    public addNote(note: Note): void {
        this.notes.push(note);
    }

    public removeNote(noteId: number): void {
        this.notes = this.notes.filter(n => n.id !== noteId);
    }

    public getAllNotes(): Note[] {
        return this.notes;
    }
}