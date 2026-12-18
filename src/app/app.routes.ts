import { Routes } from '@angular/router';
import {HomePage} from './homepage';
import {TabsComponent} from './tabs/tabs.component';
import { MainChurchComponent } from './pages/main-church/main-church.component';
import { HistoryComponent } from './pages/history/history.component';
import { SettingsComponent } from './pages/settings/settings.component';

export const routes: Routes = [
  { path: '', redirectTo: 'tabs/calculate', pathMatch: 'full' },
  {
    path: 'tabs',
    component: TabsComponent,
    children: [
      { path: 'calculate', component: HomePage },
      { path: 'history', component: HistoryComponent },
      { path: 'settings', component: SettingsComponent },
      { path: '', redirectTo: 'calculate', pathMatch: 'full' },
    ],
  },
  { path: '**', redirectTo: 'tabs/calculate' },
];