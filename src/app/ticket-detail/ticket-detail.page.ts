import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { DataService, Ticket } from '../services/data.service';

@Component({
  selector: 'app-ticket-detail',
  templateUrl: './ticket-detail.page.html',
  styleUrls: ['./ticket-detail.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, RouterLink]
})
export class TicketDetailPage implements OnInit {
  private route = inject(ActivatedRoute);
  private dataService = inject(DataService);
  
  ticket?: Ticket;

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.ticket = this.dataService.getTicketById(id);
  }

  ionViewWillEnter() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.ticket = this.dataService.getTicketById(id);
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
}
