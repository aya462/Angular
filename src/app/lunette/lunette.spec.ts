import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Lunette } from './lunette';

describe('Lunette', () => {
  let component: Lunette;
  let fixture: ComponentFixture<Lunette>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Lunette]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Lunette);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
