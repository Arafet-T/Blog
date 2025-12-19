import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { ArtService } from '../services/art.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-author',
  standalone: true,
  imports: [RouterModule, CommonModule],
  templateUrl: './author.component.html',
  styleUrl: './author.component.css'
})
export class AuthorComponent implements OnInit{

  id: any
  author: any
  articles: any

  constructor(private act: ActivatedRoute, private auserv: AuthService, private artserv: ArtService) { }
  ngOnInit(): void {
    
    this.id = this.act.snapshot.paramMap.get('id')
    this.auserv.getAuthorById(this.id)
      .subscribe(
        res => {
          this.author = res
          console.log(this.author)
        },
        err => console.log(err)
      )

    this.artserv.getArticleByIdAuthor(this.id)
      .subscribe(
        res => this.articles = res,
        err => console.log(err)
      )
  }

  delete(id: any) {
    this.artserv.deletePost(id)
      .subscribe(
        res => {
          console.log(res)
          this.ngOnInit()      // Auto refresh
        },
        err => console.log(err)
      )
  }
}
