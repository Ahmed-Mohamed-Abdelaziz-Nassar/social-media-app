import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { PostsService } from '../../core/services/posts.service';
import { Post } from '../../core/models/post.interface';
import { CommentPostComponent } from '../feed/components/feed-content/comment-post/comment-post.component';

@Component({
  selector: 'app-details',
  imports: [CommentPostComponent],
  templateUrl: './details.component.html',
  styleUrl: './details.component.css',
})
export class DetailsComponent implements OnInit {
  // get id from url
  private readonly activatedRoute = inject(ActivatedRoute);
  private readonly postsService = inject(PostsService);
  postId: string = '';
  post: Post = {} as Post;
  ngOnInit(): void {
    this.activatedRoute.paramMap.subscribe((params) => {
      const id = params.get('id');
      this.postId = id!;
      console.log('====================================');
      console.log('id' + id);
      console.log('====================================');
      this.getPostDetails();
    });
  }
  getPostDetails(): void {
    this.postsService.getSinglePost(this.postId).subscribe({
      next: (res) => {
        console.log('====================================');
        console.log('Post Details:', res);
        console.log('====================================');
        this.post = res.data.post;
      },
      error: (err) => {
        console.log('Error fetching post details:', err);
      },
    });
  }
}
