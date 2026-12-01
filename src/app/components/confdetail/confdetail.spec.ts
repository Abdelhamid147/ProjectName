import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Confdetail } from './confdetail';

describe('Confdetail', () => {
  let component: Confdetail;
  let fixture: ComponentFixture<Confdetail>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Confdetail],
    }).compileComponents();

    fixture = TestBed.createComponent(Confdetail);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
