import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { Authentication } from '../services/authentication';
import { Login } from './login';

describe('Login', () => {
  let component: Login;
  let fixture: ComponentFixture<Login>;
  const router = {
    navigate: vi.fn<Router['navigate']>(),
    navigateByUrl: vi.fn<Router['navigateByUrl']>()
  };
  const authentication = {
    login: vi.fn<Authentication['login']>(),
    isLoggedIn: vi.fn<Authentication['isLoggedIn']>()
  };

  beforeEach(async () => {
    vi.clearAllMocks();
    await TestBed.configureTestingModule({
      imports: [Login],
      providers: [
        { provide: Router, useValue: router },
        { provide: Authentication, useValue: authentication }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(Login);
    component = fixture.componentInstance;
    fixture.autoDetectChanges();
    await fixture.whenStable();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it.each([
    ['name', { name: '', email: 'test@example.com', password: 'secret' }],
    ['email', { name: 'Test User', email: '', password: 'secret' }],
    ['password', { name: 'Test User', email: 'test@example.com', password: '' }]
  ])('shows a validation error when the %s is missing', async (_field, credentials) => {
    component.credentials = credentials;

    component.onLoginSubmit();
    await fixture.whenStable();

    expect(component.formError).toBe('All fields are required, please try again');
    expect(fixture.nativeElement.textContent).toContain(
      'All fields are required, please try again'
    );
    expect(authentication.login).not.toHaveBeenCalled();
    expect(router.navigateByUrl).toHaveBeenCalledWith('#');
  });

  it('logs in and navigates home immediately when authentication succeeds', () => {
    component.credentials = {
      name: 'Test User',
      email: 'test@example.com',
      password: 'secret'
    };
    authentication.isLoggedIn.mockReturnValue(true);

    component.onLoginSubmit();

    expect(authentication.login).toHaveBeenCalledWith(
      { name: 'Test User', email: 'test@example.com' },
      'secret'
    );
    expect(authentication.isLoggedIn).toHaveBeenCalledOnce();
    expect(router.navigate).toHaveBeenCalledWith(['']);
    expect(component.formError).toBe('');
  });

  it('navigates home after the login delay if authentication succeeds', () => {
    vi.useFakeTimers();
    component.credentials = {
      name: 'Test User',
      email: 'test@example.com',
      password: 'secret'
    };
    authentication.isLoggedIn
      .mockReturnValueOnce(false)
      .mockReturnValue(true);

    component.onLoginSubmit();
    expect(router.navigate).not.toHaveBeenCalled();

    vi.advanceTimersByTime(3000);

    expect(authentication.isLoggedIn).toHaveBeenCalledTimes(2);
    expect(router.navigate).toHaveBeenCalledWith(['']);
  });

  it('does not navigate home after the delay if authentication fails', () => {
    vi.useFakeTimers();
    component.credentials = {
      name: 'Test User',
      email: 'test@example.com',
      password: 'secret'
    };
    authentication.isLoggedIn.mockReturnValue(false);

    component.onLoginSubmit();
    vi.advanceTimersByTime(3000);

    expect(authentication.isLoggedIn).toHaveBeenCalledTimes(2);
    expect(router.navigate).not.toHaveBeenCalled();
  });
});
