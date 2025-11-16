import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router'; // ← AÑADIR ESTO
import { 
  IonHeader, 
  IonToolbar, 
  IonTitle, 
  IonContent, 
  IonItem, 
  IonLabel, 
  IonInput, 
  IonButton 
} from '@ionic/angular/standalone';
import { AuthService, User } from '../services/auth';

@Component({
  selector: 'app-register',
  templateUrl: './register.page.html',
  styleUrls: ['./register.page.scss'],
  standalone: true,
  imports: [
    FormsModule,
    RouterLink, // ← AÑADIR ESTO
    IonHeader, 
    IonToolbar, 
    IonTitle, 
    IonContent, 
    IonItem, 
    IonLabel, 
    IonInput, 
    IonButton
  ]
})
export class RegisterPage {
  user: User = {
    id: 0,
    username: '',
    password: '',
    storeName: '',
    storeImageUrl: ''
  };

  constructor(private authService: AuthService, private router: Router) { }

  onRegister() {
    if (this.authService.register(this.user)) {
      this.router.navigate(['/home']);
    } else {
      alert('El usuario ya existe');
    }
  }
}