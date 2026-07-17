import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AllsuggestedpostsComponent } from './allsuggestedposts.component';

describe('AllsuggestedpostsComponent', () => {
  let component: AllsuggestedpostsComponent;
  let fixture: ComponentFixture<AllsuggestedpostsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AllsuggestedpostsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AllsuggestedpostsComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
