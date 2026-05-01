import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule, NavController, ToastController } from '@ionic/angular';
import { ActivatedRoute } from '@angular/router';
import { DataService, Ticket, Technician } from '../services/data.service';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-status-update',
  templateUrl: './status-update.page.html',
  styleUrls: ['./status-update.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class StatusUpdatePage implements OnInit {
  private route = inject(ActivatedRoute);
  private dataService = inject(DataService);
  private authService = inject(AuthService);
  private navCtrl = inject(NavController);
  private toastController = inject(ToastController);

  ticket?: Ticket;
  technicians: Technician[] = [];
  
  newStatus: any = 'Em Atendimento';
  comment: string = '';
  assignedTechId?: number;

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.ticket = this.dataService.getTicketById(id);
    this.technicians = this.dataService.getTechnicians();
    
    if (this.ticket) {
      this.newStatus = this.ticket.status;
      this.assignedTechId = this.ticket.technicianId;
    }
  }

  async onUpdate() {
    if (!this.ticket) return;

    if (!this.comment) {
      const toast = await this.toastController.create({
        message: 'Adicione um comentário para a atualização!',
        duration: 2000,
        color: 'warning'
      });
      toast.present();
      return;
    }

    const user = this.authService.getCurrentUser();
    const updatedBy = user ? user.name : 'Administrador';

    // Update technician if changed
    if (this.assignedTechId && this.assignedTechId !== this.ticket.technicianId) {
      this.dataService.assignTechnician(this.ticket.id, this.assignedTechId);
    }

    // Update status
    this.dataService.updateTicketStatus(this.ticket.id, this.newStatus, this.comment, updatedBy);

    const toast = await this.toastController.create({
      message: 'Status atualizado!',
      duration: 2000,
      color: 'success'
    });
    toast.present();
    this.navCtrl.back();
  }
}
