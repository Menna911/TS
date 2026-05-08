import { User } from './classes/User';
import { Admin } from './classes/Admin';
import { Note } from './classes/Note';
import { NoteBook } from './classes/NoteBook';
import { Storage } from './classes/Storage';


try {
    const menna = new User(1, "Menna", "menna@test.com", "pass123", "0123", 22);
    const myNotebook = new NoteBook();
    const note1 = new Note(101, "OOP Task", "Learn TypeScript Composition", menna);
    
    myNotebook.addNote(note1);
    menna.displayInfo();
    console.log(note1.preview());

    const userStorage = new Storage<User>();
    userStorage.addItem(menna);
} catch (e: any) {
    console.log(e.message);
}