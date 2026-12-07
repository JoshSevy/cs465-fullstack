import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Authentication } from './services/authentication';
import { App } from './app';

describe('App', () => {
  const authentication = {
    isLoggedIn: vi.fn<Authentication['isLoggedIn']>(),
    logout: vi.fn<Authentication['logout']>()
  };

  beforeEach(async () => {
    vi.clearAllMocks();
    authentication.isLoggedIn.mockReturnValue(false);

    await TestBed.configureTestingModule({
      imports: [App],
      providers: [
        { provide: Authentication, useValue: authentication },
        provideRouter([])
      ]
    }).compileComponents();
  });

  it('renders the navbar and router outlet', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.autoDetectChanges();
    await fixture.whenStable();

    expect(fixture.nativeElement.querySelector('app-navbar')).not.toBeNull();
    expect(fixture.nativeElement.querySelector('router-outlet')).not.toBeNull();
  });

  it('renders the navbar login link for logged-out users', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.autoDetectChanges();
    await fixture.whenStable();

    const loginLink: HTMLAnchorElement | null =
      fixture.nativeElement.querySelector('.navbar-end a');
    expect(loginLink?.textContent).toContain('Log In');
    expect(loginLink?.getAttribute('href')).toBe('/login');
  });
});
