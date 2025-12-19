import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TrainingZones } from './training-zones';

describe('TrainingZones', () => {
  let component: TrainingZones;
  let fixture: ComponentFixture<TrainingZones>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TrainingZones]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TrainingZones);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
