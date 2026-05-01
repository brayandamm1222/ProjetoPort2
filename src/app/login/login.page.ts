import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule, ToastController } from '@ionic/angular';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class LoginPage {
  email = 'admin@tech.com';
  password = 'admin123';
  
  private authService = inject(AuthService);
  private router = inject(Router);
  private toastController = inject(ToastController);

  async onLogin() {
    if (this.authService.login(this.email, this.password)) {
      this.router.navigateByUrl('/home');
    } else {
      const toast = await this.toastController.create({
        message: 'Credenciais inválidas!',
        duration: 2000,
        color: 'danger',
        position: 'bottom'
      });
      toast.present();
    }
  }
}
