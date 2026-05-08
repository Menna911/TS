export class User {
    private id: number;
    public name: string;
    public email: string;
    private password: string;
    public phone: string;
    protected age: number;

    constructor(id: number, name: string, email: string, password: string, phone: string, age: number) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.password = password;
        this.phone = phone;
        if (age >= 18 && age <= 60) {
            this.age = age;
        } else {
            throw new Error("age must be between 18 & 60");
        }
    }

    public displayInfo(): void {
        console.log(`User: ${this.name} | Email: ${this.email} | Age: ${this.age}`);
    }

    
    public getId(): number {
        return this.id;
    }
}
