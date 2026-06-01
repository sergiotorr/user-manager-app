import {
  Component,
  OnInit
} from '@angular/core';

import {
  CommonModule
} from '@angular/common';

import {
  UserService
} from '../../services/user';

@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './user-list.html'
})
export class UserListComponent implements OnInit {

  users: any[] = [];

  constructor(
    private userService: UserService
  ) {}

  async ngOnInit() {

    this.users =
      await this.userService.getUsers();

  }

  async deleteUser(id: number) {

    await this.userService.deleteUser(id);

    this.users =
      this.users.filter(
        user => user.id !== id
      );

    alert('Usuario eliminado');

  }

}