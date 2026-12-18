import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MainChurchComponent } from './main-church.component';

describe('MainChurchComponent', () => {
  let component: MainChurchComponent;
  let fixture: ComponentFixture<MainChurchComponent>;

  beforeEach(() => {
    fixture = TestBed.createComponent(MainChurchComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
