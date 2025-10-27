import { Injectable } from '@angular/core';
import { Haptics, ImpactStyle, NotificationType } from '@capacitor/haptics';

@Injectable({
  providedIn: 'root',
})
export class HapticsService {
  async impact(style: 'light' | 'medium' | 'heavy' = 'light') {
    await Haptics.impact({ style: this.mapImpact(style) });
  }

  async notification(type: 'success' | 'warning' | 'error' = 'success') {
    await Haptics.notification({ type: this.mapNotification(type) });
  }

  async vibrate(duration = 100) {
    await Haptics.vibrate({ duration });
  }

  private mapImpact(style: string): ImpactStyle {
    switch (style) {
      case 'medium': return ImpactStyle.Medium;
      case 'heavy': return ImpactStyle.Heavy;
      default: return ImpactStyle.Light;
    }
  }

  private mapNotification(type: string): NotificationType {
    switch (type) {
      case 'warning': return NotificationType.Warning;
      case 'error': return NotificationType.Error;
      default: return NotificationType.Success;
    }
  }
}
