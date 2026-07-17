import { Component, inject, OnInit, signal, WritableSignal } from '@angular/core';
import { sign } from 'crypto';
import { FriendsService } from '../../../../shared/services/friends.service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-friends',
  imports: [RouterLink],
  templateUrl: './friends.component.html',
  styleUrl: './friends.component.scss',
})
export class FriendsComponent implements OnInit {


  suggestedFriends: WritableSignal<any[]> = signal<any[]>([]);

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
    });
  }
}
