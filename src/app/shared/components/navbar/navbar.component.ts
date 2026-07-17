import { Component, inject, OnInit, signal, WritableSignal } from '@angular/core';
import { FlowbiteService } from '../../../core/services/flowbite/flowbite.service';
import { initFlowbite } from 'flowbite';
import { AuthService } from '../../../core/services/auth/auth.service';
import { Router } from '@angular/router';
import { ProfileService } from '../../../core/services/profile/profile.service';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink,RouterLinkActive],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss',
})
export class NavbarComponent implements OnInit {
    private router:Router=inject(Router);
  private authService:AuthService=inject(AuthService);

  profileService:ProfileService = inject(ProfileService);
  userData:WritableSignal<any>=signal<any>(null);

 constructor(private flowbiteService: FlowbiteService) {}

  ngOnInit(): void {

    this.profileService.getMyProfile().subscribe({
      next:(res)=>{
        this.userData.set(res.data);
        console.log(this.userData());
      },
      error:(err)=>{
        console.log(err);
      }
    })
    this.flowbiteService.loadFlowbite((flowbite) => {
      initFlowbite();
    });
  }

  logout(){
    localStorage.clear();
    this.router.navigate(['/login']);
    this.authService.userData.set(null);
  }

}
