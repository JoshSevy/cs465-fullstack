import {
  HttpHandler,
  HttpRequest,
  HttpResponse
} from '@angular/common/http';
import { TestBed } from '@angular/core/testing';
import { Authentication } from '../services/authentication';
import { JwtInterceptor } from './jwt-interceptor';
import { of } from 'rxjs';

describe('JwtInterceptor', () => {
  let interceptor: JwtInterceptor;
  const authentication = {
    isLoggedIn: vi.fn<Authentication['isLoggedIn']>(),
    getToken: vi.fn<Authentication['getToken']>()
  };
  const next: HttpHandler = {
    handle: vi.fn<HttpHandler['handle']>(() => of(new HttpResponse()))
  };

  beforeEach(() => {
    vi.clearAllMocks();
    TestBed.configureTestingModule({
      providers: [
        JwtInterceptor,
        { provide: Authentication, useValue: authentication }
      ]
    });
    interceptor = TestBed.inject(JwtInterceptor);
  });

  it('adds the bearer token to requests from logged-in users', () => {
    authentication.isLoggedIn.mockReturnValue(true);
    authentication.getToken.mockReturnValue('valid-token');
    const request = new HttpRequest('GET', 'http://localhost:3000/api/trips');

    interceptor.intercept(request, next);

    const interceptedRequest = vi.mocked(next.handle).mock.calls[0][0];
    expect(interceptedRequest.headers.get('Authorization'))
      .toBe('Bearer valid-token');
  });

  it('passes requests through unchanged when the user is logged out', () => {
    authentication.isLoggedIn.mockReturnValue(false);
    const request = new HttpRequest('GET', 'http://localhost:3000/api/trips');

    interceptor.intercept(request, next);

    expect(next.handle).toHaveBeenCalledWith(request);
    expect(authentication.getToken).not.toHaveBeenCalled();
  });

  it.each(['login', 'register'])(
    'does not add a token to the %s API request',
    (endpoint) => {
      authentication.isLoggedIn.mockReturnValue(true);
      const request = new HttpRequest(
        'POST',
        `http://localhost:3000/api/${endpoint}`,
        null
      );

      interceptor.intercept(request, next);

      expect(next.handle).toHaveBeenCalledWith(request);
      expect(authentication.getToken).not.toHaveBeenCalled();
    }
  );
});
