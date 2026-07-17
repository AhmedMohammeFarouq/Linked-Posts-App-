import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AllsuggestedfriendsComponent } from './allsuggestedfriends.component';

describe('AllsuggestedfriendsComponent', () => {
  let component: AllsuggestedfriendsComponent;
  let fixture: ComponentFixture<AllsuggestedfriendsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AllsuggestedfriendsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AllsuggestedfriendsComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
