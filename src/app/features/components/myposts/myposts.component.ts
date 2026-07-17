import { Component, inject, OnInit, signal, WritableSignal } from '@angular/core';
import { PostsService } from '../../../shared/services/post/posts.service';
import { DatePipe } from '@angular/common';
import { TimeAgoPipe } from '../../../shared/pipes/timeAgo/time-ago.pipe';

@Component({
  selector: 'app-myposts',
  imports: [TimeAgoPipe],
  templateUrl: './myposts.component.html',
  styleUrl: './myposts.component.scss',
})
export class MypostsComponent implements OnInit {
homePosts:WritableSignal<any>=signal<any>(null)
postsService:PostsService=inject(PostsService);

ngOnInit(){
  this.postsService.getHomeFeedPosts().subscribe({
    next:(res)=>{
      this.homePosts.set(res.data.posts);
      console.log(this.homePosts());
    },
    error:(err)=>{
      console.log(err);
    }
  })
}
}
