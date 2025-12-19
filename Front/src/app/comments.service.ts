import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class CommentsService {

  private baseUrl = 'http://localhost:3000/api/comments';

  constructor(private http: HttpClient) {}

  addComment(articleId: string, content: string) {
    return this.http.post(`${this.baseUrl}/${articleId}`, { content });
  }

  getComments(articleId: string) {
    return this.http.get(`${this.baseUrl}/${articleId}`);
  }
}
