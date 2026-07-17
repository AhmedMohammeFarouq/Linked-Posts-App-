
import { Component, inject, OnInit, signal, WritableSignal } from '@angular/core';
import { PostsService } from '../../../shared/services/post/posts.service';
import { DatePipe } from '@angular/common';
import { TimeAgoPipe } from '../../../shared/pipes/timeAgo/time-ago.pipe';
import { RouterLink } from '@angular/router';


@Component({
  selector: 'app-allsuggestedposts',
  imports: [TimeAgoPipe,RouterLink],
  templateUrl: './allsuggestedposts.component.html',
  styleUrl: './allsuggestedposts.component.scss',
})
export class AllsuggestedpostsComponent {

  homePosts:WritableSignal<any>=signal<any>(null)
postsService:PostsService=inject(PostsService);
like:WritableSignal<number>=signal<number>(0)

ngOnInit(){
  this.getHomePosts();

}


getHomePosts(){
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



likeAndUnlike(item: any) {


  item.isLiked = !item.isLiked;
  item.likesCount += item.isLiked ? 1 : -1;

  this.postsService.likeAndUnlikePost(item.id).subscribe({

    next: (res: any) => {

      item.isLiked = res.data.liked;
      item.likesCount = res.data.likesCount;
    },

    error: () => {

      item.isLiked = !item.isLiked;
      item.likesCount += item.isLiked ? 1 : -1;
    }

  });

}

}
