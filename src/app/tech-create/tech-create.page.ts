import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule, NavController, ToastController } from '@ionic/angular';
import { DataService } from '../services/data.service';

@Component({
  selector: 'app-tech-create',
  templateUrl: './tech-create.page.html',
  styleUrls: ['./tech-create.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class TechCreatePage {
  private dataService = inject(DataService);
  private navCtrl = inject(NavController);
  private toastController = inject(ToastController);

  tech: any = {
    name: '',
    email: '',
    specialty: '',
    status: 'Ativo'
  };

  async onSave() {
    if (!this.tech.name || !this.tech.email) {
      const toast = await this.toastController.create({
        message: 'Preencha os campos obrigatórios!',
        duration: 2000,
        color: 'warning'
      });
      toast.present();
      return;
    }

    this.dataService.addTechnician(this.tech);
    const toast = await this.toastController.create({
      message: 'Técnico cadastrado com sucesso!',
      duration: 2000,
      color: 'success'
    });
    toast.present();
    this.navCtrl.back();
  }
}
