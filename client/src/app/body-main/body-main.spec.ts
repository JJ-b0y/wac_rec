import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BodyMain } from './body-main';

describe('BodyMain', () => {
  let component: BodyMain;
  let fixture: ComponentFixture<BodyMain>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BodyMain],
    }).compileComponents();

    fixture = TestBed.createComponent(BodyMain);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
