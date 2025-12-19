import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ArtService } from '../services/art.service';
import { CommonModule } from '@angular/common';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './detail.component.html',
  styleUrl: './detail.component.css'
})
export class DetailComponent implements OnInit{

  id: any
  article: any
  idAuthor: any
  author: any

  constructor(private act: ActivatedRoute, private artserv: ArtService, public authserv: AuthService) {  }

  ngOnInit() {
    this.id = this.act.snapshot.paramMap.get('id')
    this.artserv.getArticleById(this.id)
      .subscribe(
        res => {
          this.article = res
          this.idAuthor = this.article.idAuthor

        },
        err => console.log(err)
      )
  }
}
