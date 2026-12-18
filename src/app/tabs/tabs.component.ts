import { Component, OnInit } from "@angular/core";
import { IonLabel, IonIcon, IonTabs,  IonTabButton, IonTabBar} from "@ionic/angular";
import { addIcons } from 'ionicons';
import {
  settingsOutline,
  timeOutline,
  calculatorOutline
} from 'ionicons/icons';

@Component({
  selector: "app-tabs",
  templateUrl: "./tabs.component.html",
  styleUrls: ["./tabs.component.scss"],
  imports: [IonLabel, IonIcon, IonTabs, IonTabButton,IonTabBar],
})
export class TabsComponent implements OnInit {
  constructor() {

     addIcons({
      timeOutline,
      settingsOutline,
      calculatorOutline,
      // pieChartOutline
    });
  }

  ngOnInit() {}


  
}
