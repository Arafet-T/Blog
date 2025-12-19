import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ArtService {

  constructor(private http: HttpClient) { }

  url = 'http://127.0.0.1:3000/article/'

  create(article: any) {
    return this.http.post(this.url + 'add', article)
  }

  getAll() {
    return this.http.get(this.url + 'all')
  }

  getArticleByIdAuthor(idAuthor: any) {
    return this.http.get(this.url + 'getbyidauthor/' + idAuthor)
  }

  getArticleById(idArticle: any) {
    return this.http.get(this.url + 'getbyid/' + idArticle)
  }

  searchArticles(query: string) {
    return this.http.get<any[]>(`${this.url}search?q=${query}`)
  }

  deletePost(idArticle: any) {
    return this.http.delete(this.url + 'delete/' + idArticle)
  }

  updatePost(idArticle: any, article: any) {
    return this.http.put(this.url + 'update/' + idArticle, article)
  }

}
