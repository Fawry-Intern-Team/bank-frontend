import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserAccountDetails } from './user-account-details';

describe('UserAccountDetails', () => {
  let component: UserAccountDetails;
  let fixture: ComponentFixture<UserAccountDetails>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UserAccountDetails]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UserAccountDetails);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
