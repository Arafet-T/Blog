import { Component } from '@angular/core';
import { ArtService } from '../services/art.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-search',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './search.component.html',
  styleUrl: './search.component.css'
})
export class SearchComponent {
  searchTerm = '';
  results: any[] = [];

  constructor(private articleService: ArtService) {}

  search() {
    this.articleService.searchArticles(this.searchTerm).subscribe(
      res => this.results = res,
      err => console.error(err)
    );
  }

}
