export enum Status {
    Active = 'פעיל',
    Removed = 'הוסר'
}

export interface Contact {
    id: number;
    firstname: string;
    lastname: string;
    phone: string;
    email: string;
    status: Status;
} 
