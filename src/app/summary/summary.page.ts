import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { DataService } from '../services/data.service';

@Component({
  selector: 'app-summary',
  templateUrl: './summary.page.html',
  styleUrls: ['./summary.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule]
})
export class SummaryPage {
  private dataService = inject(DataService);
  summary = this.dataService.getSummary();

  ionViewWillEnter() {
    this.summary = this.dataService.getSummary();
  }

  getPercentage(value: number) {
    if (this.summary.total === 0) return 0;
    return Math.round((value / this.summary.total) * 100);
  }
}
