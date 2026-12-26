import { Component, inject, OnInit } from "@angular/core";
import { IonLabel, IonIcon, IonTabs,  IonTabButton, IonTabBar} from "@ionic/angular";
import { addIcons } from 'ionicons';
import {
  settingsOutline,
  timeOutline,
  calculatorOutline
} from 'ionicons/icons';
import { LanguageService } from "../services/language.service";

@Component({
  selector: "app-tabs",
  templateUrl: "./tabs.component.html",
  styleUrls: ["./tabs.component.scss"],
  imports: [IonLabel, IonIcon, IonTabs, IonTabButton,IonTabBar],
})
export class TabsComponent implements OnInit {
  private langService =  inject(LanguageService);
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
