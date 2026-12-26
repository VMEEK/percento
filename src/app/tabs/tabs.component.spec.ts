import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideIonicAngular } from '@ionic/angular';
import { describe, it, expect, beforeEach } from 'vitest';
import { TabsComponent } from './tabs.component';

describe('TabsComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TabsComponent],
      providers: [provideIonicAngular(), provideRouter([])],
    }).compileComponents();
  });

  it('should create', () => {
    const fixture = TestBed.createComponent(TabsComponent);
    expect(fixture.componentInstance).toBeTruthy();
  });
});
