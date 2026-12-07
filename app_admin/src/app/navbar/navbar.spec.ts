import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Authentication } from '../services/authentication';
import { Navbar } from './navbar';

describe('Navbar', () => {
  let component: Navbar;
  let fixture: ComponentFixture<Navbar>;
  const authentication = {
    isLoggedIn: vi.fn<Authentication['isLoggedIn']>(),
    logout: vi.fn<Authentication['logout']>()
  };

  async function createComponent(isLoggedIn: boolean): Promise<void> {
    authentication.isLoggedIn.mockReturnValue(isLoggedIn);
    await TestBed.configureTestingModule({
      imports: [Navbar],
      providers: [
        { provide: Authentication, useValue: authentication },
        provideRouter([])
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(Navbar);
    component = fixture.componentInstance;
    fixture.autoDetectChanges();
    await fixture.whenStable();
  }

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('shows the login link when logged out', async () => {
    await createComponent(false);

    const loginLink: HTMLAnchorElement | null =
      fixture.nativeElement.querySelector('.navbar-end a');
    expect(loginLink?.textContent).toContain('Log In');
    expect(loginLink?.getAttribute('href')).toBe('/login');
    expect(fixture.nativeElement.textContent).not.toContain('Log Out');
  });

  it('shows the logout link when logged in', async () => {
    await createComponent(true);

    expect(fixture.nativeElement.textContent).toContain('Log Out');
    expect(fixture.nativeElement.textContent).not.toContain('Log In');
    expect(authentication.isLoggedIn).toHaveBeenCalled();
  });

  it('logs out when the logout link is clicked', async () => {
    await createComponent(true);

    const logoutLink: HTMLAnchorElement | null =
      fixture.nativeElement.querySelector('.navbar-end a');
    logoutLink?.click();

    expect(authentication.logout).toHaveBeenCalledOnce();
  });
});
