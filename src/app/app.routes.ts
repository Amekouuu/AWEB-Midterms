import { Routes } from '@angular/router';
// Notice the path starts with './' and targets the exact filename in your screenshot
import { Home } from './home/home';
import { Pagenotfound } from './pagenotfound/pagenotfound';
import { Tailwind } from './tailwind/tailwind';
import { JoinUs } from './join-us/join-us';
import { About } from './about/about';
import { Partners } from './partners/partners';

export const routes: Routes = [
  { path: 'home', component: Home },
  { path: 'join-us', component: JoinUs },
  { path: 'about', component: About },
  { path: 'partners', component: Partners },
  { path: 'tailwind', component: Tailwind },
  { path: '**', component: Pagenotfound }
];
