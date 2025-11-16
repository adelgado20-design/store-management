import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { 
  IonApp, 
  IonRouterOutlet, 
  IonSplitPane, 
  IonMenu, 
  IonHeader, 
  IonToolbar, 
  IonTitle, 
  IonContent, 
  IonList, 
  IonItem, 
  IonLabel, 
  IonMenuToggle, 
  IonButtons, 
  IonMenuButton, 
  IonIcon,
  IonAvatar
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { 
  homeOutline, 
  cubeOutline, 
  peopleOutline, 
  logOutOutline,
  menuOutline // AÑADIR 'menuOutline'
} from 'ionicons/icons';
import { AuthService, User } from '../services/auth';

@Component({
  selector: 'app-main-layout',
  templateUrl: './main-layout.page.html',
  styleUrls: ['./main-layout.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonApp, 
    IonRouterOutlet, 
    IonSplitPane, 
    IonMenu, 
    IonHeader, 
    IonToolbar, 
    IonTitle, 
    IonContent, 
    IonList, 
    IonItem, 
    IonLabel, 
    IonMenuToggle, 
    IonButtons, 
    IonMenuButton, 
    IonIcon,
    IonAvatar
  ]
})
export class MainLayoutPage implements OnInit {
  currentUser: User | null = null;

  constructor(private authService: AuthService, private router: Router) {
    addIcons({ 
      homeOutline, 
      cubeOutline, 
      peopleOutline, 
      logOutOutline,
      menuOutline // AÑADIR 'menuOutline'
    });
  }

  ngOnInit() {
    this.currentUser = this.authService.getCurrentUser();
    if (!this.currentUser) {
      this.router.navigate(['/login']);
    }
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}