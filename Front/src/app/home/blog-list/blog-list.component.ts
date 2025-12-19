import { Component } from '@angular/core';
import { ArtService } from '../../services/art.service';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-blog-list',
  standalone: true,
  imports: [RouterModule, CommonModule],
  templateUrl: './blog-list.component.html',
  styleUrl: './blog-list.component.css'
})
export class BlogListComponent {
  articles: any
  author: any
  id: any

  constructor(artserv: ArtService, authserv: AuthService) {
    artserv.getAll()
      .subscribe(
        res => this.articles = res,
        err => console.log(err)
      )

    authserv.getAuthorById(this.id)
      .subscribe(
        res => this.author = res,
        err => console.log(err)
      )
  }
}
