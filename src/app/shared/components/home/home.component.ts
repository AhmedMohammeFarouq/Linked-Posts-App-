import { Component } from '@angular/core';
import { NavbarComponent } from '../navbar/navbar.component';
import { SidebarComponent } from '../../../features/components/sidebar/sidebar/sidebar.component';
import { FriendsComponent } from '../../../features/components/friends/friends/friends.component';
import { FeedComponent } from '../../../features/components/feed/feed.component';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [NavbarComponent,SidebarComponent,FriendsComponent,FeedComponent,RouterOutlet],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent {

}
