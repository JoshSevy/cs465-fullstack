import { TestBed } from '@angular/core/testing';
import { of, throwError } from 'rxjs';
import { AuthResponse } from '../models/auth-response';
import { User } from '../models/user';
import { BROWSER_STORAGE } from '../storage';
import { Authentication } from './authentication';
import { TripData } from './trip-data';

describe('Authentication', () => {
  let service: Authentication;
  const storage = {
    getItem: vi.fn<Storage['getItem']>(),
    setItem: vi.fn<Storage['setItem']>(),
    removeItem: vi.fn<Storage['removeItem']>()
  };
  const tripData = {
    login: vi.fn<TripData['login']>(),
    register: vi.fn<TripData['register']>()
  };
  const user: User = { name: 'Test User', email: 'test@example.com' };

  beforeEach(() => {
    vi.clearAllMocks();
    storage.getItem.mockReturnValue(null);

    TestBed.configureTestingModule({
      providers: [
        { provide: BROWSER_STORAGE, useValue: storage },
        { provide: TripData, useValue: tripData }
      ]
    });
    service = TestBed.inject(Authentication);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  function tokenWithPayload(payload: object): string {
    return `header.${btoa(JSON.stringify(payload))}.signature`;
  }

  it('returns an empty string when no token is stored', () => {
    expect(service.getToken()).toBe('');
    expect(storage.getItem).toHaveBeenCalledWith('travlr-token');
  });

  it('returns the stored token', () => {
    storage.getItem.mockReturnValue('saved-token');

    expect(service.getToken()).toBe('saved-token');
  });

  it('saves and removes the token using the expected storage key', () => {
    service.saveToken('new-token');
    service.logout();

    expect(storage.setItem).toHaveBeenCalledWith('travlr-token', 'new-token');
    expect(storage.removeItem).toHaveBeenCalledWith('travlr-token');
  });

  it('reports whether the stored token is still valid', () => {
    expect(service.isLoggedIn()).toBe(false);

    storage.getItem.mockReturnValue(
      tokenWithPayload({ exp: Date.now() / 1000 + 60 })
    );
    expect(service.isLoggedIn()).toBe(true);

    storage.getItem.mockReturnValue(
      tokenWithPayload({ exp: Date.now() / 1000 - 60 })
    );
    expect(service.isLoggedIn()).toBe(false);
  });

  it('returns the current user from the token payload', () => {
    storage.getItem.mockReturnValue(
      tokenWithPayload({ email: user.email, name: user.name })
    );

    expect(service.getCurrentUser()).toEqual(user);
  });

  it('logs in and stores the returned token', () => {
    const response: AuthResponse = { token: 'login-token' };
    tripData.login.mockReturnValue(of(response));

    service.login(user, 'password');

    expect(tripData.login).toHaveBeenCalledWith(user, 'password');
    expect(service.authResp).toEqual(response);
    expect(storage.setItem).toHaveBeenCalledWith('travlr-token', 'login-token');
  });

  it('logs login errors', () => {
    const error = new Error('login failed');
    const log = vi.spyOn(console, 'log').mockImplementation(() => undefined);
    tripData.login.mockReturnValue(throwError(() => error));

    service.login(user, 'password');

    expect(log).toHaveBeenCalledWith(`Error: ${error}`);
  });

  it('registers the user and stores the returned token', () => {
    const response: AuthResponse = { token: 'registration-token' };
    tripData.register.mockReturnValue(of(response));

    service.register(user, 'password');

    expect(tripData.register).toHaveBeenCalledWith(user, 'password');
    expect(service.authResp).toEqual(response);
    expect(storage.setItem).toHaveBeenCalledWith(
      'travlr-token',
      'registration-token'
    );
  });

  it('logs registration errors', () => {
    const error = new Error('registration failed');
    const log = vi.spyOn(console, 'log').mockImplementation(() => undefined);
    tripData.register.mockReturnValue(throwError(() => error));

    service.register(user, 'password');

    expect(log).toHaveBeenCalledWith(`Error: ${error}`);
  });
});
