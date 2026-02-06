import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Formicer } from './formicer';

describe('Formicer', () => {
  let component: Formicer;
  let fixture: ComponentFixture<Formicer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Formicer]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Formicer);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
