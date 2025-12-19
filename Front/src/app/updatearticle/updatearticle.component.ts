import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ArtService } from '../services/art.service';
import { ActivatedRoute, Router } from '@angular/router';
import { AngularEditorModule } from '@kolkov/angular-editor';

@Component({
  selector: 'app-updatearticle',
  standalone: true,
  imports: [FormsModule, AngularEditorModule],
  templateUrl: './updatearticle.component.html',
  styleUrl: './updatearticle.component.css'
})
export class UpdatearticleComponent {

  article: any
  identifier: any

  image: any
  tag: any = ''

  constructor(private act: ActivatedRoute, private artserv: ArtService, private router: Router) {
    this.identifier = this.act.snapshot.paramMap.get('id')       // jebna lid mel URL
    this.artserv.getArticleById(this.identifier)
      .subscribe(
        res => this.article = res,
        err => console.log(err)
      )
  }

  select(e: any) {
    this.image = e.target.files[0]
  }

  update() {
    let formData = new FormData()
    formData.append('title', this.article.title)
    formData.append('content', this.article.content)
    formData.append('tags', this.article.tags.toString())
    formData.append('description', this.article.description)
    formData.append('image', this.image)
    this.artserv.updatePost(this.identifier, formData)
      .subscribe(
        res => {
          console.log(res)
          this.router.navigate(['/home'])
        },
        err => console.log(err)
      )
  }

}
