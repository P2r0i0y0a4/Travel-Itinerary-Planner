import { Router, Routes } from '@angular/router';
import { TripPlanner } from './features/trip-planner/trip.planner.component/trip.planner.component';
import { Dashboard } from './features/dashboard/dashboard.component/dashboard.component';
import { Itinerary } from './features/itinerary/itinerary.component/itinerary.component';
import { Compare, Weather } from './features/weather-compare/weather-compare/weather-compare';
import { AuthService } from './core/services/auth.service';
import { inject } from '@angular/core';
import { LoginPage } from './features/login-page/login-page/login-page';
import { SignUp } from './features/sign-up/sign-up/sign-up';


const authGuard = () => {
  const auth   = inject(AuthService);
  const router = inject(Router);
  if (auth.isLoggedIn()) return true;
  router.navigate(['/login']);
  return false;
};
 
const publicGuard = () => {
  const auth   = inject(AuthService);
  const router = inject(Router);
  if (!auth.isLoggedIn()) return true;
  router.navigate(['']);
  return false;
};
export const routes: Routes = [
  {path:'login', component:LoginPage, canActivate:[publicGuard]},
  {path:'sign-up', component:SignUp, canActivate:[publicGuard]},
  { path: '',           component: Dashboard   },
  { path: 'trips/new',  component: TripPlanner },
  { path: 'trips/:id',  component: Itinerary   },
  { path: 'weather',    component: Weather     },
  { path: 'compare',    component: Compare     },
  { path: '**',         redirectTo: ''         }
];