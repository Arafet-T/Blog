import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../services/auth.service';
import { ArtService } from '../services/art.service';
import { Router } from '@angular/router';
import { AngularEditorModule } from '@kolkov/angular-editor';

@Component({
  selector: 'app-createarticle',
  standalone: true,
  imports: [FormsModule, AngularEditorModule],
  templateUrl: './createarticle.component.html',
  styleUrl: './createarticle.component.css'
})
export class CreatearticleComponent {

  article = {
    title: '',
    content: '',
    tags: [] as string[],
    description: ''
  }

  image: any
  tag: any = ''

  constructor(private auserv: AuthService, private artserv: ArtService, private router: Router) {  }

  select(e: any) {
    this.image = e.target.files[0]
  }

  create() {
    let formData = new FormData()
    formData.append('title', this.article.title)
    formData.append('content', this.article.content)
    formData.append('tags', this.article.tags.toString())
    formData.append('description', this.article.description)
    formData.append('image', this.image)
    formData.append('idAuthor', this.auserv.getAuthorDataFromToken().id)

    this.artserv.create(formData)
      .subscribe(
        res => {
          console.log(res)
          this.router.navigate(['/home'])
        },
        err => console.log(err)
      )
  }
}
