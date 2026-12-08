import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { Trip } from '../models/trip';
import { Authentication } from '../services/authentication';
import { TripCard } from './trip-card';

describe('TripCard', () => {
  let component: TripCard;
  let fixture: ComponentFixture<TripCard>;
  let router: { navigate: ReturnType<typeof vi.fn> };
  const authentication = {
    isLoggedIn: vi.fn<Authentication['isLoggedIn']>()
  };
  const trip: Trip = {
    _id: '1',
    code: 'CLRR210621',
    name: "Claire's Reef",
    length: '4 nights / 5 days',
    start: '2021-06-21T08:00:00Z',
    resort: 'Coral Sands, 5 stars',
    perPerson: '1999.00',
    image: 'reef3.jpg',
    description: "Explore the coral gardens at Claire's Reef."
  };

  beforeEach(async () => {
    vi.clearAllMocks();
    authentication.isLoggedIn.mockReturnValue(true);
    router = { navigate: vi.fn().mockResolvedValue(true) };
    await TestBed.configureTestingModule({
      imports: [ TripCard ],
      providers: [
        { provide: Router, useValue: router },
        { provide: Authentication, useValue: authentication }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(TripCard);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('trip', trip);
    fixture.autoDetectChanges();
    await fixture.whenStable();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('should render trip details', () => {
    expect(fixture.nativeElement.textContent).toContain("Claire's Reef");
    expect(fixture.nativeElement.textContent).toContain('Coral Sands, 5 stars');
    expect(fixture.nativeElement.textContent).toContain('4 nights / 5 days');
    expect(fixture.nativeElement.querySelector('img').getAttribute('src'))
      .toBe('assets/images/reef3.jpg');
  });

  it('should store the trip code and navigate to edit-trip', () => {
    component.editTrip(trip);

    expect(localStorage.getItem('tripCode')).toBe('CLRR210621');
    expect(router.navigate).toHaveBeenCalledWith([ 'edit-trip' ]);
  });

  it('should emit the trip code after deletion is confirmed', () => {
    vi.spyOn(window, 'confirm').mockReturnValue(true);
    const emit = vi.spyOn(component.tripDeleted, 'emit');

    fixture.nativeElement.querySelector('button.btn-danger').click();

    expect(window.confirm).toHaveBeenCalledWith(
      `Are you sure you want to delete the trip "${trip.name}"?`
    );
    expect(emit).toHaveBeenCalledWith(trip.code);
  });

  it('should not emit the trip code when deletion is cancelled', () => {
    vi.spyOn(window, 'confirm').mockReturnValue(false);
    const emit = vi.spyOn(component.tripDeleted, 'emit');

    fixture.nativeElement.querySelector('button.btn-danger').click();

    expect(emit).not.toHaveBeenCalled();
  });
});
