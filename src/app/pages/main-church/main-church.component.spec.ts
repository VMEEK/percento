import { TestBed } from '@angular/core/testing';
import { provideIonicAngular } from '@ionic/angular';
import { describe, it, expect, beforeEach } from 'vitest';
import { MainChurchComponent } from './main-church.component';
import { DEFAULT_MAIN_CHURCH_RULES } from "../../data";

describe('MainChurchComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MainChurchComponent],
      providers: [provideIonicAngular()],
    }).compileComponents();
  });

  it('should create', () => {
    const fixture = TestBed.createComponent(MainChurchComponent);
    fixture.componentRef.setInput('rules', DEFAULT_MAIN_CHURCH_RULES);
    fixture.detectChanges();
    expect(fixture.componentInstance).toBeTruthy();
  });
});
