import { Component, inject, signal, WritableSignal } from '@angular/core';
import { ProfileService } from '../../../core/services/profile/profile.service';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { PostsService } from '../../../shared/services/post/posts.service';
import { TimeAgoPipe } from '../../../shared/pipes/timeAgo/time-ago.pipe';

@Component({
  selector: 'app-userprofile',
  imports: [TimeAgoPipe,RouterLink],
  templateUrl: './userprofile.component.html',
  styleUrl: './userprofile.component.scss',
})
export class UserprofileComponent {
  profileService: ProfileService = inject(ProfileService);
  postsService:PostsService =inject(PostsService)
  activatedRoute:ActivatedRoute=inject(ActivatedRoute)
  userData: WritableSignal<any> = signal<any>(null);
  userPostsData: WritableSignal<any> = signal<any>(null);


  ngOnInit() {

    this.activatedRoute.params.subscribe((data)=>{
      console.log(data['id']);
      this.getUserData(data['id'])
      this.getUserPosts(data['id'])

    })

  }

  getUserData(data:string){
    this.profileService.getUsrProfile(data).subscribe((res)=>{
      this.userData.set(res.data)
      console.log(this.userData());
    })
  }

  getUserPosts(id:string){
    this.postsService.getUserPosts(id).subscribe({
      next:res=>{
        this.userPostsData.set(res.data.posts)
        console.log(this.userPostsData());
      }
    })
  }

}
