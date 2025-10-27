import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { HapticsService } from '../services/haptics-service';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: true,
  imports: [CommonModule, IonicModule],
})
export class HomePage {
  display = '';

  buttonLayout = [
    [
      { label: '7', value: '7' },
      { label: '8', value: '8' },
      { label: '9', value: '9' },
      { label: '÷', value: '/' },
    ],
    [
      { label: '4', value: '4' },
      { label: '5', value: '5' },
      { label: '6', value: '6' },
      { label: '×', value: '*' },
    ],
    [
      { label: '1', value: '1' },
      { label: '2', value: '2' },
      { label: '3', value: '3' },
      { label: '-', value: '-' },
    ],
    [
      { label: '0', value: '0' },
      { label: '.', value: '.' },
      { label: '=', value: '=', color: 'success' },
      { label: '+', value: '+' },
    ],
    [
      { label: 'C', value: 'C', color: 'danger' },
    ],
  ];

  constructor(private haptics: HapticsService) {}

  onButtonPress(value: string) {
    if (value === 'C') {
      this.display = '';
      this.haptics.impact('medium');
    } else if (value === '=') {
      try {
        const result = eval(this.display);
        this.display = result.toString();
        this.haptics.notification('success');
      } catch {
        this.display = 'Error';
        this.haptics.vibrate(150);
      }
    } else {
      this.display += value;
      this.haptics.impact('light');
    }
  }
}
