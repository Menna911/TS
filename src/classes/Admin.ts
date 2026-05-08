import { User } from './User';
export class Admin extends User {

    public manageNotes(): void {
        console.log(`Admin ${this.name} is now managing notes...`);
    }
}