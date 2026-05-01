import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule, ToastController, NavController } from '@ionic/angular';
import { DataService, Ticket, Technician } from '../services/data.service';

@Component({
  selector: 'app-ticket-create',
  templateUrl: './ticket-create.page.html',
  styleUrls: ['./ticket-create.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class TicketCreatePage {
  private dataService = inject(DataService);
  private toastController = inject(ToastController);
  private navCtrl = inject(NavController);

  ticket: any = {
    title: '',
    description: '',
    category: '',
    priority: 'Média',
    customerName: '',
    customerContact: '',
    technicianId: undefined
  };

  technicians: Technician[] = [];

  constructor() {
    this.technicians = this.dataService.getTechnicians();
  }

  async onSave() {
    if (!this.ticket.title || !this.ticket.customerName) {
      const toast = await this.toastController.create({
        message: 'Preencha os campos obrigatórios!',
        duration: 2000,
        color: 'warning'
      });
      toast.present();
      return;
    }

    this.dataService.addTicket(this.ticket);
    const toast = await this.toastController.create({
      message: 'Chamado criado com sucesso!',
      duration: 2000,
      color: 'success'
    });
    toast.present();
    this.navCtrl.back();
  }
}
