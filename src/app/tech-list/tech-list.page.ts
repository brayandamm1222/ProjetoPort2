import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { RouterLink } from '@angular/router';
import { DataService, Technician } from '../services/data.service';

@Component({
  selector: 'app-tech-list',
  templateUrl: './tech-list.page.html',
  styleUrls: ['./tech-list.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, RouterLink]
})
export class TechListPage {
  private dataService = inject(DataService);
  technicians: Technician[] = [];

  ionViewWillEnter() {
    this.technicians = this.dataService.getTechnicians();
  }
}
