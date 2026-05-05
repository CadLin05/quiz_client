export interface user{
    id: number;
    username: string;
    role: "student" | "teacher"; //true if teacher
}
//will need to use ENUM("teacher", "student")