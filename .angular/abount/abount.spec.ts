import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Abount } from './abount';

describe('Abount', () => {
  let component: Abount;
  let fixture: ComponentFixture<Abount>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Abount],
    }).compileComponents();

    fixture = TestBed.createComponent(Abount);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
