import { Component, inject, signal, WritableSignal } from '@angular/core';
import { ProfileService } from '../../../core/services/profile/profile.service';
import { sign } from 'crypto';

@Component({
  selector: 'app-profile',
  imports: [],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.scss',
})
export class ProfileComponent {
  profileService: ProfileService = inject(ProfileService);

  userData: WritableSignal<any> = signal<any>(null);

  ngOnInit() {
    this.profileService.getMyProfile().subscribe({
      next: (res) => {
        this.userData.set(res.data);
        console.log(this.userData());
      },
      error: (err) => {
        console.log(err);
      },
    });
  }
}
