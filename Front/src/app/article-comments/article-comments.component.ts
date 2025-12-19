import { Component, Input, OnInit } from '@angular/core';
import { CommentsService } from '../comments.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-article-comments',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './article-comments.component.html',
  styleUrl: './article-comments.component.css'
})
export class ArticleCommentsComponent implements OnInit{

  @Input() articleId!: string;
  comments: any[] = [];
  newComment = '';

  constructor(private commentsService: CommentsService) {}

  ngOnInit() {
    this.loadComments();
  }

  loadComments() {
    this.commentsService.getComments(this.articleId).subscribe(res => {
      this.comments = res as any[];
    });
  }

  submitComment() {
    if (!this.newComment.trim()) return;
    this.commentsService.addComment(this.articleId, this.newComment).subscribe(() => {
      this.newComment = '';
      this.loadComments();
    });
  }

}
