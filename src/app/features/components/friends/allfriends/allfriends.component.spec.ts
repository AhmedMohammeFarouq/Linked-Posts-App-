import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AllfriendsComponent } from './allfriends.component';

describe('AllfriendsComponent', () => {
  let component: AllfriendsComponent;
  let fixture: ComponentFixture<AllfriendsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AllfriendsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AllfriendsComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
