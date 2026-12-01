import { inject, Service } from '@angular/core';
import {HttpClient} from '@angular/common/http';
import { Contact } from '../interfaces/contact';
import { Observable } from 'rxjs';
@Service()
export class ContactService {
    static getAll() {
      throw new Error('Method not implemented.');
    }
    server_api_url="https://localhost:7285/api/Contacts"

    private http = inject(HttpClient);

    getAll():Observable<Contact[]>
    {
        return this.http.get<Contact[]>(this.server_api_url)
    }
    getById(id :number):Observable<Contact>
    {
        return this.http.get<Contact>(`${this.server_api_url}/${id}`)
    }

    add(contact: Contact): Observable<Contact> 
    {
        return this.http.post<Contact>(`${this.server_api_url}`, contact);
    }

    update(contact: Contact): Observable<Contact> {
    return this.http.put<Contact>(`${this.server_api_url}`, contact);
    }
    
} 