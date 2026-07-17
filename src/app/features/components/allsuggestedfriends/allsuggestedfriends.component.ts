import { Component, inject, OnInit, signal, WritableSignal } from '@angular/core';

import { RouterLink } from '@angular/router';
import { FriendsService } from '../../../shared/services/friends.service';

@Component({
  selector: 'app-allsuggestedfriends',
  imports: [],
  templateUrl: './allsuggestedfriends.component.html',
  styleUrl: './allsuggestedfriends.component.scss',
})
export class AllsuggestedfriendsComponent {
  suggestedFriends: WritableSignal<any> = signal<any>(null);

  friendsService: FriendsService = inject(FriendsService);



  ngOnInit(): void {
    this.getSuggestedFriends();
  }

  getSuggestedFriends() {
    this.friendsService.getSuggestedFriends().subscribe({
      next: (res) => {
        this.suggestedFriends.set(res.data.suggestions);
        console.log(this.suggestedFriends());
      },
      error: (err) => {
        console.log(err);
      },
    })
}
}

