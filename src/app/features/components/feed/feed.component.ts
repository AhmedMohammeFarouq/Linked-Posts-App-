import { Component, inject, OnInit, signal, WritableSignal } from '@angular/core';
import { ProfileService } from '../../../core/services/profile/profile.service';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-feed',
  imports: [RouterOutlet],
  templateUrl: './feed.component.html',
  styleUrl: './feed.component.scss',
})
export class FeedComponent implements OnInit{
profileService:ProfileService=inject(ProfileService)
userData:WritableSignal<any>=signal<any>(null)


ngOnInit(): void {
  this.getUserData()
}

getUserData(){
  this.profileService.getMyProfile().subscribe({
    next:(res)=>{
      this.userData.set(res.data)
      console.log(this.userData());

    },
    error:(err)=>{
      console.log(err)
    }
  })
}



}
