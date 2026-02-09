import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SharedUiModule } from './shared-ui';

describe('SharedUi', () => {
  let component: SharedUiModule;
  let fixture: ComponentFixture<SharedUiModule>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SharedUiModule]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SharedUiModule);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
