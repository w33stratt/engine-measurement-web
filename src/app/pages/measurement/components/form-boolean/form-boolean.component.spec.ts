import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormBooleanComponent } from './form-boolean.component';

describe('FormBooleanComponent', () => {
  let component: FormBooleanComponent;
  let fixture: ComponentFixture<FormBooleanComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FormBooleanComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormBooleanComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
