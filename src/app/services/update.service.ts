import { Injectable } from '@angular/core';
import { Capacitor } from '@capacitor/core';
import { CapacitorUpdater } from '@capgo/capacitor-updater';

interface RemoteVersion {
  version: string;
  url: string;
}

@Injectable({ providedIn: 'root' })
export class UpdateService {
  // Bump this string (e.g., '1.0.1', '1.0.2') every time you publish an OTA update
  private readonly CURRENT_VERSION = '1.0.0';
// private readonly VERSION_URL = 'https://web.app' + '/version.json';


  // Point this to your public GitHub Release asset or Firebase Hosting URL
  private readonly VERSION_URL =
    'https://percento-fgm-2026.web.app';

  async init() {
    if (!Capacitor.isNativePlatform()) return;

    // Tell native layer the current bundle booted cleanly
    await CapacitorUpdater.notifyAppReady();

    try {
      const res = await fetch(`${this.VERSION_URL}?t=${Date.now()}`);
      if (!res.ok) return;

      const remote: RemoteVersion = await res.json();
      if (remote.version && remote.version !== this.CURRENT_VERSION) {
        const bundle = await CapacitorUpdater.download({
          url: remote.url,
          version: remote.version,
        });
        // Applies the update silently the next time the user opens Percento
        await CapacitorUpdater.set(bundle);
      }
    } catch {
      // Offline in church — silently ignore and keep using current bundle
    }
  }
}
