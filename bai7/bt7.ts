class Student{
    private id: string;
    private name: string;
    constructor(id: string, name: string) {
        this.id = id;
        this.name = name;
    }
    getId(): string {
        return this.id;
    }
    getName(): string {
        return this.name;
    }
    getInfor(): string{
        return `ID: ${this.id} - Tên Sinh Viên: ${this.name}`;
    }
    updateInfor(id?: string, name?: string) {
        if(id) {
            this.id = id;
        }
        if(name) {
            this.name = name;
        }
    }
}

let allStudent: Student[] = [];

interface MethodOfStudent{
    showStudent(): void;
    addStudent(student: Student): void;
    filterStudent(id: string):void;
    addStudentInClass(id: string):void;
    removeStudent(id: string): void;
    editStudent(id: string, idAfterEdit: string, nameAfterEdit: string): void;
}

class Classroom implements MethodOfStudent {
    private students: Student[] = [];
    constructor(student: Student[] = []) {
        this.students = student;
    }

    addStudent(student: Student): void {
        this.students.push(student);   
    }
    filterStudent(id: string): void {
        const search = this.students.find(s => s.getId() === id);
        
        if (search) {
            console.log(`Tìm thấy sinh viên ${search.getId()} | ${search.getName()}`);
        }else {
            console.log("Không tìm thấy sinh viên");
        }
    }
    addStudentInClass(studentId: string): void {
        const index = allStudent.findIndex(s => s.getId() === studentId);
        const check = allStudent[index];
        if (check) {
            this.students.push(check);
            allStudent.splice(index, 1);
        }else {
            console.log("Không tìm thấy ID");
            
        }
    }

    removeStudent(id: string): void {
        const index = this.students.findIndex(s => s.getId() === id);
        if(index !== -1) {
            const removedStudent = this.students[index];
            if(removedStudent) {
                allStudent.push(removedStudent);    
            }
            this.students.splice(index, 1);
        }else {
            console.log("Không tìm thấy ID cần xóa");
        }
    }

    editStudent(id: string, idAfterEdit: string, nameAfterEdit: string): void {
        const found = this.students.find(s => s.getId() === id);

        if (found) {
            found.updateInfor(idAfterEdit, nameAfterEdit);
        }else {
            console.log("Không tìm thấy ID cần sửa");
            
        }
    }
    showStudent(): void {
        this.students.forEach(s => {
            console.log(`${s.getInfor()}`);
            
        });
    };        
}
allStudent.push(
    new Student("S01", "Nguyễn Văn A"),
    new Student("S02", "Trần Thị B"),
    new Student("S03", "Lê Văn C"),
    new Student("S04", "Phạm Văn D"),
    new Student("S05", "Võ Thị E"),
    new Student("S06", "Hoàng Văn F")
);

const class1 = new Classroom();
const class2 = new Classroom();

class1.addStudentInClass("S01");
class1.addStudentInClass("S02");
class1.addStudentInClass("S03");

class2.addStudentInClass("S04");
class2.addStudentInClass("S05");
class2.addStudentInClass("S06");

console.log("=== Lớp 1 ===");
class1.showStudent();

console.log("=== Lớp 2 ===");
class2.showStudent();

console.log("=== allStudent sau khi chia lớp ===");
console.log(allStudent);

console.log("=== Lớp học sau khi xóa ===");
class1.removeStudent("S01");
console.log(class1);

console.log("=== Lớp học sau khi sửa ===");
class2.editStudent("S04", "S08", "Phạm Văn G");
console.log(class2);



