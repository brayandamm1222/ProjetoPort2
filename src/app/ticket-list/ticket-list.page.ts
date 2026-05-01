import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { RouterLink } from '@angular/router';
import { DataService, Ticket } from '../services/data.service';

@Component({
  selector: 'app-ticket-list',
  templateUrl: './ticket-list.page.html',
  styleUrls: ['./ticket-list.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, RouterLink]
})
export class TicketListPage {
  private dataService = inject(DataService);
  tickets: Ticket[] = [];

  ionViewWillEnter() {
    this.tickets = this.dataService.getTickets();
  }

  getStatusColor(status: string) {
    switch (status) {
      case 'Aberto': return 'warning';
      case 'Em Atendimento': return 'primary';
      case 'Concluído': return 'success';
      case 'Cancelado': return 'danger';
      default: return 'medium';
    }
  }

  getPriorityColor(priority: string) {
    switch (priority) {
      case 'Crítica': return 'danger';
      case 'Alta': return 'warning';
      case 'Média': return 'primary';
      default: return 'success';
    }
  }
}
