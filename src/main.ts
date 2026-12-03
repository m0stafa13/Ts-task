//! 1 - Base Class: User
class User {
    public id: number
    public name: string
    public email: string
    private password: string
    private phone: string
    protected age: number
    private notebooks: NoteBook[] = []

    constructor(id: number, name: string, email: string, password: string, phone: string, age: number) {
        this.id = id
        this.name = name
        this.email = email
        this.password = password
        this.phone = phone
        this.age = User.validateAge(age)
    }

    private static validateAge(age: number): number {
        if (age < 18 || age > 60) {
            throw new Error("Age must be between 18 and 60")
        }
        return age
    }

    getAge(): number {
        return this.age
    }

    setAge(value: number) {
        this.age = User.validateAge(value)
    }

    // function to print user information
    displayInfo(): void {
        console.log(
            `User ${this.id} | name: ${this.name} | email: ${this.email} | phone: ${this.phone} | age: ${this.age}`
        )
    }

    //! 5 - Aggregation 
    addNotebook(notebook: NoteBook): void {
        this.notebooks.push(notebook)
    }

    getNotebooks(): NoteBook[] {
        return this.notebooks
    }
}

//! 2 - Inheritance: Admin extends User
class Admin extends User {
    manageNotes(notebook: NoteBook, noteId: number): void {
        notebook.removeNote(noteId)
        console.log(`Admin ${this.name} removed note #${noteId}`)
    }
}

//!  Note 
class Note {
    public id: number
    public title: string
    public content: string
    public userId: number
    public author: User 

    constructor(id: number, title: string, content: string, author: User) {
        this.id = id
        this.title = title
        this.content = content
        this.author = author
        this.userId = author.id
    }

    preview(): string {
        const max = 20
        const short = this.content.length > max ? this.content.slice(0, max) + "..." : this.content
        return `${this.title}: ${short}`
    }
}

//! 4 - Composition
class NoteBook {
    private notes: Note[] = []

    constructor(public title: string) { }

    addNote(id: number, title: string, content: string, author: User): void {
        this.notes.push(new Note(id, title, content, author))
    }

    removeNote(id: number): void {
        this.notes = this.notes.filter((note) => note.id !== id)
    }

    getNotes(): Note[] {
        return this.notes
    }
}

//! 7 - Generics: Storage<T>
class Storage<T> {
    private items: T[] = []

    addItem(item: T): void {
        this.items.push(item)
    }

    removeItem(item: T): void {
        this.items = this.items.filter((i) => i !== item)
    }

    getAllItems(): T[] {
        return this.items
    }
}

//! Test
const user = new User(1, "mostafa", "mostafa@mail.com", "123456", "01000000000", 21)
user.displayInfo()

const admin = new Admin(2, "admin", "admin@mail.com", "admin123", "01111111111", 30)
admin.displayInfo()

const notebook = new NoteBook("My Notebook")
user.addNotebook(notebook) 

notebook.addNote(1, "hello", "hello world, this is long content", user)
notebook.addNote(2, "hi", "hi world", user)
notebook.getNotes().forEach((n) => console.log(n.preview()))

admin.manageNotes(notebook, 1)
console.log(notebook.getNotes().length)

const numbers = new Storage<number>()
numbers.addItem(10)
numbers.addItem(20)
numbers.removeItem(10)
console.log(numbers.getAllItems())
