import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
// import { Users } from './users/users';
import { Home } from './Component/home/home';
import  {ContactService } from './Services/contact-service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],//,Home],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('divur');

}

