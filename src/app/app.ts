import { Component } from '@angular/core';

import {
  UserListComponent
} from './components/user-list/user-list';

import {
  UserFormComponent
} from './components/user-form/user-form';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    UserFormComponent,
    UserListComponent
  ],
  templateUrl: './app.html'
})
export class App {
}