import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LgpdBannerComponent } from './lgpd-banner.component';

describe('LgpdBannerComponent', () => {
  let component: LgpdBannerComponent;
  let fixture: ComponentFixture<LgpdBannerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LgpdBannerComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LgpdBannerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
