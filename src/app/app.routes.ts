import { Routes } from '@angular/router';
import { LoginComponent } from './core/components/login/login.component';
import { RegisterComponent } from './core/components/register/register.component';
import { NotfoundComponent } from './shared/components/notfound/notfound.component';
import { HomeComponent } from './shared/components/home/home.component';
import { FeedComponent } from './features/components/feed/feed.component';
import { ProfileComponent } from './features/components/profile/profile.component';
import { AllsuggestedfriendsComponent } from './features/components/allsuggestedfriends/allsuggestedfriends.component';
import { MypostsComponent } from './features/components/myposts/myposts.component';
import { NotificationsComponent } from './features/components/notifications/notifications.component';
import { SavedComponent } from './features/components/saved/saved.component';
import { CommunityComponent } from './features/components/community/community.component';
import { AllsuggestedpostsComponent } from './features/components/allsuggestedposts/allsuggestedposts.component';
import { UserprofileComponent } from './features/components/userprofile/userprofile.component';

export const routes: Routes = [
  {path:'', redirectTo:'login',pathMatch:"full"},
  {path:'login', component:LoginComponent , title:'login'},
  {path:'register', component:RegisterComponent , title:'register'},
  {path:'home', component:HomeComponent , title:'home', children:[
    {path:'' ,redirectTo:'feed' , pathMatch:'full'},
    {path:'feed' ,component:FeedComponent , title:'feed'
      ,children:[
        {path:'' ,redirectTo:'allsuggestedposts', pathMatch:'full' , title:'allsuggestedposts '},
        {path:'allsuggestedposts' ,component:AllsuggestedpostsComponent , title:'allsuggestedposts'},
        {path:'saved' ,component:SavedComponent , title:'saved'},
        {path:'community' ,component:CommunityComponent , title:'community'},
        {path:'myposts' ,component:MypostsComponent , title:'myposts'},
    ]
  },

    {path:'profile' ,component:ProfileComponent , title:'profile'},
    {path:'userprofile/:id' ,component:UserprofileComponent , title:'userprofile'},
    {path:'allsuggestedfriends' ,component:AllsuggestedfriendsComponent , title:'allsuggestedfriends'},
    {path:'notifications' ,component:NotificationsComponent , title:'notifications'},
    {path:'allsuggestedfriends' ,component:AllsuggestedfriendsComponent , title:'allsuggestedfriends'},
    {path:'**' ,component:NotfoundComponent , title:'notfound'},
  ]},

  {path:'**', component:NotfoundComponent , title:'notfound'},

];
