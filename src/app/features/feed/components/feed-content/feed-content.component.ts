import { Component, inject, OnInit } from '@angular/core';
import { PostsService } from '../../../../core/services/posts.service';
import { Post } from '../../../../core/models/post.interface';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { CommentPostComponent } from './comment-post/comment-post.component';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-feed-content',
  imports: [ReactiveFormsModule, CommentPostComponent, RouterLink],
  templateUrl: './feed-content.component.html',
  styleUrl: './feed-content.component.css',
})
export class FeedContentComponent implements OnInit {
  private readonly postsService = inject(PostsService);

  content: FormControl = new FormControl('');
  privacy: FormControl = new FormControl('public');

  userID: string = '';
  userName: string = '';
  userImg: string = '';
  postList: Post[] = [];
  saveFile!: File;
  imgUrl: string | ArrayBuffer | null | undefined;
  ngOnInit() {
    this.getAppPostData();
    this.userID = JSON.parse(localStorage.getItem('userSocialData')!)?._id;
    this.userName = JSON.parse(localStorage.getItem('userSocialData')!)?.name;
    this.userImg = JSON.parse(localStorage.getItem('userSocialData')!)?.photo;
    console.log('====================================');
    console.log('userID' + this.userID);
    console.log('====================================');
  }
  getAppPostData(): void {
    // Implement logic to fetch and return post data for the feed
    this.postsService.getAllPosts().subscribe({
      next: (res) => {
        // console.log('====================================');
        // console.log(res);
        // console.log(res.data.posts);
        // console.log('====================================');
        this.postList = res.data.posts;
      },
      error: (err) => {
        // console.log('Error fetching posts:', err);
      },
      complete: () => {
        // console.log('Finished fetching posts');
      },
    });
  }
  changeImg(e: Event): void {
    const input = e.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.saveFile = input.files[0];
      const fileReader = new FileReader();
      fileReader.readAsDataURL(this.saveFile);
      fileReader.onload = (e: ProgressEvent<FileReader>) => {
        this.imgUrl = e.target?.result;
      };
    }
  }
  submitForm(e: Event, form: HTMLFormElement): void {
    e.preventDefault();
    const formData = new FormData();

    if (this.content.value) {
      formData.append('body', this.content.value);
    }
    if (this.privacy.value) {
      formData.append('privacy', this.privacy.value);
    }
    if (this.saveFile) {
      formData.append('image', this.saveFile);
    }
    // console.log('====================================');
    // console.log(this.saveFile);
    // console.log(this.privacy.value);
    // console.log(this.content.value);
    // console.log('====================================');
    this.postsService.createPost(formData).subscribe({
      next: (res) => {
        // console.log('====================================');
        // console.log(res);
        // console.log('====================================');

        if (res.success) {
          form.reset();
          this.imgUrl = '';
          this.getAppPostData();
        }

        // console.log('====================================');
      },
      error(err) {
        console.log('====================================');
        console.log(err);
        console.log('====================================');
      },
    });
  }
  deletePostItem(postId: string): void {
    this.postsService.deletePost(postId).subscribe({
      next: (res) => {
        // console.log('====================================');
        // console.log(res);
        // console.log('====================================');
        if (res.success === true) {
          this.getAppPostData();
        }
      },
      error(err) {
        console.log('====================================');
        console.log(err);
        console.log('====================================');
      },
    });
  }
}
