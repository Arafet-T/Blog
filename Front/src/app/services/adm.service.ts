import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AdmService {

  constructor(private http: HttpClient) { }

  private url = 'http://127.0.0.1:3000'

  makeAuthor(userId: string) {
    return this.http.put(`${this.url}/admin/make-author/${userId}`, {});
  }

  getAllUsers() {
    return this.http.get<any[]>(`${this.url}/admin/all`);
  }

  isHeAnAdmin() {
    return this
  }


}
