import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PersonnelChipComponent } from './personnel-chip.component';

describe('PersonnelChipComponent', () => {
  let component: PersonnelChipComponent;
  let fixture: ComponentFixture<PersonnelChipComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PersonnelChipComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PersonnelChipComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
