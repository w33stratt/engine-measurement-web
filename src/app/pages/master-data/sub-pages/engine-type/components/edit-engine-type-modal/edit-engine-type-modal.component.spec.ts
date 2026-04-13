import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditEngineTypeModalComponent } from './edit-engine-type-modal.component';

describe('EditEngineTypeModalComponent', () => {
  let component: EditEngineTypeModalComponent;
  let fixture: ComponentFixture<EditEngineTypeModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EditEngineTypeModalComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditEngineTypeModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
