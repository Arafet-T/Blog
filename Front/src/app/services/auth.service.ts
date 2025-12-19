import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor(private http: HttpClient) { }

  private url = 'http://127.0.0.1:3000/author/'

  register (author: any) {
    return this.http.post(this.url + 'register', author)
  }

  login (author: any) {
    return this.http.post(this.url + 'login', author)
  }

  isLogedin() {
    return localStorage.getItem('token')
  }

  getAuthorDataFromToken() {
    let token = localStorage.getItem('token')
    if (token) return JSON.parse(window.atob(token.split('.')[1]))
  }

  getAuthorById(id: any) {
    return this.http.get(this.url + 'getbyid/' + id)
  }

  resetPassword(data: any) {
    return this.http.post<any>(this.url + 'reset-password', data);
  }






}
