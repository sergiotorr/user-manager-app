import {
  Component
} from '@angular/core';

import {
  FormsModule
} from '@angular/forms';

import {
  UserService
} from '../../services/user';

@Component({
  selector: 'app-user-form',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './user-form.html'
})
export class UserFormComponent {

  name = '';
  job = '';

  constructor(
    private userService: UserService
  ) {}

  async createUser() {

    const result =
      await this.userService.createUser({
        name: this.name,
        job: this.job
      });

    alert(
      'Usuario creado con ID: ' +
      result.id
    );

    this.name = '';
    this.job = '';

  }

}