import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { IonicModule } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { 
  homeOutline, homeSharp, 
  addCircleOutline, addCircleSharp, 
  listOutline, listSharp, 
  peopleOutline, peopleSharp, 
  personAddOutline, personAddSharp, 
  pieChartOutline, pieChartSharp, 
  informationCircleOutline, informationCircleSharp, 
  logOutOutline, logOutSharp,
  buildOutline, buildSharp,
  timeOutline, timeSharp,
  addOutline, addSharp,
  documentTextOutline, documentTextSharp,
  mailOutline, mailSharp,
  add
} from 'ionicons/icons';
import { AuthService } from './services/auth.service';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: true,
  imports: [IonicModule, RouterLink, RouterLinkActive, CommonModule],
})
export class AppComponent {
  private authService = inject(AuthService);
  private router = inject(Router);

  public appPages = [
    { title: 'Menu Principal', url: '/home', icon: 'home' },
    { title: 'Lista de Chamados', url: '/ticket-list', icon: 'list' },
    { title: 'Novo Chamado', url: '/ticket-create', icon: 'add-circle' },
    { title: 'Lista de Técnicos', url: '/tech-list', icon: 'people' },
    { title: 'Novo Técnico', url: '/tech-create', icon: 'person-add' },
    { title: 'Resumo', url: '/summary', icon: 'pie-chart' },
    { title: 'Sobre', url: '/about', icon: 'information-circle' },
  ];

  constructor() {
    addIcons({ 
      homeOutline, homeSharp, 
      addCircleOutline, addCircleSharp, 
      listOutline, listSharp, 
      peopleOutline, peopleSharp, 
      personAddOutline, personAddSharp, 
      pieChartOutline, pieChartSharp, 
      informationCircleOutline, informationCircleSharp, 
      logOutOutline, logOutSharp,
      buildOutline, buildSharp,
      timeOutline, timeSharp,
      addOutline, addSharp,
      documentTextOutline, documentTextSharp,
      mailOutline, mailSharp,
      add
    });
  }

  isLoggedIn() {
    return this.authService.isLoggedIn();
  }

  logout() {
    this.authService.logout();
    this.router.navigateByUrl('/login');
  }
}
