import { Component, inject } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { TripService } from './core/services/trip.service';
import { Dashboard } from './features/dashboard/dashboard.component/dashboard.component';
import { Weather } from './features/weather-compare/weather-compare/weather-compare';
import { TripPlanner } from './features/trip-planner/trip.planner.component/trip.planner.component';
import { Itinerary } from './features/itinerary/itinerary.component/itinerary.component';
import { LoginPage } from './features/login-page/login-page/login-page';
import { SignUp } from './features/sign-up/sign-up/sign-up';
import { AuthService } from './core/services/auth.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive,Dashboard,Weather,TripPlanner,Itinerary,LoginPage,SignUp],
  template: `
    <!-- app.html -->

<nav class="bg-[#16120e] h-[62px] flex items-center sticky top-0 z-[300]">
  <div class="max-w-[1200px] mx-auto px-6 flex items-center justify-between w-full gap-4">

    <!-- Logo -->
    <a routerLink="/" class="flex items-center gap-2 no-underline flex-shrink-0">
      <span class="w-2 h-2 rounded-full bg-[#d4581a] inline-block"></span>
      <span class="text-[#f7f2ea] font-bold text-xl" style="font-family:'Cormorant Garamond',serif">WanderPlan</span>
    </a>

    <!-- Nav links — show only when logged in -->
    @if (isLoggedIn) {
      <div class="flex gap-1">
        <a routerLink="/"
          routerLinkActive="!text-[#f7f2ea] !bg-white/[0.13]"
          [routerLinkActiveOptions]="{exact:true}"
          class="text-white/55 no-underline px-4 py-2 rounded-full text-[13.5px] font-medium transition-all hover:text-[#f7f2ea] hover:bg-white/[0.08]">
          My Trips
        </a>
        <a routerLink="/trips/new"
          routerLinkActive="!text-[#f7f2ea] !bg-white/[0.13]"
          class="text-white/55 no-underline px-4 py-2 rounded-full text-[13.5px] font-medium transition-all hover:text-[#f7f2ea] hover:bg-white/[0.08]">
          Plan Trip
        </a>
        <a routerLink="/weather"
          routerLinkActive="!text-[#f7f2ea] !bg-white/[0.13]"
          class="text-white/55 no-underline px-4 py-2 rounded-full text-[13.5px] font-medium transition-all hover:text-[#f7f2ea] hover:bg-white/[0.08]">
          Weather
        </a>
        <a routerLink="/compare"
          routerLinkActive="!text-[#f7f2ea] !bg-white/[0.13]"
          class="text-white/55 no-underline px-4 py-2 rounded-full text-[13.5px] font-medium transition-all hover:text-[#f7f2ea] hover:bg-white/[0.08]">
          Compare
        </a>
      </div>
    }

    <!-- Right side -->
    <div class="flex items-center gap-2.5 flex-shrink-0">

      @if (isLoggedIn) {
        <!-- Upcoming pill -->
        @if (tripService.upcomingTrips().length > 0) {
          <span class="bg-[rgba(212,88,26,.25)] text-[#f7a87a] border border-[rgba(212,88,26,.3)] px-3 py-1 rounded-full text-xs">
            ✈️ {{ tripService.upcomingTrips().length }} upcoming
          </span>
        }

        <!-- User name -->
        <span class="bg-white/10 border border-white/15 text-[#f7f2ea] px-3 py-1 rounded-full text-xs font-medium hidden sm:block">
          👤 {{ userName }}
        </span>

        <!-- New Trip -->
        <a routerLink="/trips/new"
          class="bg-[#d4581a] text-white no-underline px-5 py-2 rounded-full text-[13.5px] font-semibold transition-all hover:bg-[#bc4c14]">
          + New Trip
        </a>

        <!-- Sign Out -->
        <button (click)="logout()"
          class="bg-white/10 border border-white/15 text-white/60 px-4 py-2 rounded-full text-[13px] font-medium cursor-pointer transition-all hover:bg-[#c0392b] hover:text-white hover:border-transparent">
          Sign Out
        </button>

      } @else {
        <!-- Not logged in -->
        <a routerLink="/login"
          class="text-white/55 no-underline px-4 py-2 rounded-full text-[13.5px] font-medium transition-all hover:text-[#f7f2ea] hover:bg-white/[0.08]">
          Sign In
        </a>
        <a routerLink="/sign-up"
          class="bg-[#d4581a] text-white no-underline px-5 py-2 rounded-full text-[13.5px] font-semibold transition-all hover:bg-[#bc4c14]">
          Get Started
        </a>
      }

    </div>

  </div>
</nav>

<!-- Page content -->
<main class="min-h-[calc(100vh-62px)] bg-[#f7f2ea]">
  <router-outlet />
</main>
  `,
  styles: [`
    * { box-sizing: border-box; }
    .navbar { background:#16120e; height:62px; display:flex; align-items:center; position:sticky; top:0; z-index:300; }
    .nav-inner { max-width:1200px; margin:0 auto; padding:0 1.5rem; display:flex; align-items:center; justify-content:space-between; width:100%; gap:1rem; }
    .nav-logo { font-family:'Cormorant Garamond',serif; font-size:1.3rem; font-weight:700; color:#f7f2ea; text-decoration:none; display:flex; align-items:center; gap:8px; }
    .logo-dot { width:8px; height:8px; border-radius:50%; background:#d4581a; display:inline-block; }
    .nav-links { display:flex; gap:4px; }
    .nav-link { color:rgba(247,242,234,.55); text-decoration:none; padding:8px 15px; border-radius:30px; font-size:13.5px; font-weight:500; transition:all .2s; }
    .nav-link:hover { color:#f7f2ea; background:rgba(255,255,255,.08); }
    .nav-link.active { color:#f7f2ea; background:rgba(255,255,255,.13); }
    .nav-right { display:flex; align-items:center; gap:10px; }
    .upcoming-pill { background:rgba(212,88,26,.25); color:#f7a87a; border:1px solid rgba(212,88,26,.3); padding:5px 13px; border-radius:30px; font-size:12.5px; }
    .nav-cta { background:#d4581a; color:#fff; text-decoration:none; padding:9px 20px; border-radius:30px; font-size:13.5px; font-weight:600; transition:all .2s; }
    .nav-cta:hover { background:#bc4c14; }
    main { min-height:calc(100vh - 62px); background:#f7f2ea; }
  `]
})
export class App {
  tripService = inject(TripService);
  authService = inject(AuthService);

  logout() {
    this.authService.logout();
  }
 
  get isLoggedIn() {
    return this.authService.isLoggedIn();
  }
 
  get userName() {
    return this.authService.getLoggedInUser()?.name || '';
  }
}