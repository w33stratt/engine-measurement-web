import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddEngineTypeModalComponent } from './add-engine-type-modal.component';

describe('AddEngineTypeModalComponent', () => {
  let component: AddEngineTypeModalComponent;
  let fixture: ComponentFixture<AddEngineTypeModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AddEngineTypeModalComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddEngineTypeModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
