import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full',
  },
  {
    path: 'login',
    loadComponent: () => import('./login/login.page').then( m => m.LoginPage)
  },
  {
    path: 'home',
    loadComponent: () => import('./home/home.page').then( m => m.HomePage)
  },
  {
    path: 'ticket-create',
    loadComponent: () => import('./ticket-create/ticket-create.page').then( m => m.TicketCreatePage)
  },
  {
    path: 'ticket-list',
    loadComponent: () => import('./ticket-list/ticket-list.page').then( m => m.TicketListPage)
  },
  {
    path: 'ticket-detail/:id',
    loadComponent: () => import('./ticket-detail/ticket-detail.page').then( m => m.TicketDetailPage)
  },
  {
    path: 'status-update/:id',
    loadComponent: () => import('./status-update/status-update.page').then( m => m.StatusUpdatePage)
  },
  {
    path: 'tech-create',
    loadComponent: () => import('./tech-create/tech-create.page').then( m => m.TechCreatePage)
  },
  {
    path: 'tech-list',
    loadComponent: () => import('./tech-list/tech-list.page').then( m => m.TechListPage)
  },
  {
    path: 'summary',
    loadComponent: () => import('./summary/summary.page').then( m => m.SummaryPage)
  },
  {
    path: 'about',
    loadComponent: () => import('./about/about.page').then( m => m.AboutPage)
  },
];
