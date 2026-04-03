import { Component, inject, Input, input, OnInit } from '@angular/core';
import { CommentsService } from './comments.service';
import { Comment } from './comment.interface';

@Component({
  selector: 'app-comment-post',
  imports: [],
  templateUrl: './comment-post.component.html',
  styleUrl: './comment-post.component.css',
})
export class CommentPostComponent implements OnInit {
  private readonly commentsService = inject(CommentsService);
  commentsList: Comment[] = [];
  @Input() postId: string = '';
  ngOnInit(): void {
    this.geCommentPost();
  }
  geCommentPost(): void {
    this.commentsService.getPostComment(this.postId).subscribe({
      next: (res) => {
        console.log(res);
        this.commentsList = res.data.comments;
      },
      error: (err) => {
        console.log(err);
      },
    });
  }
}
