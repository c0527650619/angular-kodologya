import { Component, inject, signal } from '@angular/core';
import { ContactService } from '../../Services/contact-service';
import { Contact } from '../../interfaces/contact';

@Component({
    standalone: true,
  imports: [],
  selector: 'app-contacts-list',
  styleUrl: './contacts-list.css',
  templateUrl: './contacts-list.html',
})
export class ContactsList {
    private contactService = inject(ContactService);
    contacts= signal<Contact[]>([]);
    ngOnInit() {
    this.contactService.getAll().subscribe((contacts) => {
      this.contacts.set(contacts);
      console.log(this.contacts());
    });
      console.log("1");

  }
}

