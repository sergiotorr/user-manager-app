import { Injectable } from '@angular/core';
import axios from 'axios';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  private apiUrl =
    'https://jsonplaceholder.typicode.com/users';

  async getUsers() {

    const res =
      await axios.get(this.apiUrl);

    return res.data;

  }

  async createUser(user: any) {

    const res =
      await axios.post(
        this.apiUrl,
        user
      );

    return res.data;

  }

  async updateUser(id: number, user: any) {

    const res =
      await axios.put(
        `${this.apiUrl}/${id}`,
        user
      );

    return res.data;

  }

  async deleteUser(id: number) {

    await axios.delete(
      `${this.apiUrl}/${id}`
    );

  }

}