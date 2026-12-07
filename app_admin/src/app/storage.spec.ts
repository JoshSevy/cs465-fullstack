import { TestBed } from '@angular/core/testing';
import { BROWSER_STORAGE } from './storage';
import { Storage } from './storage';

describe('Storage', () => {
  it('can be instantiated', () => {
    expect(new Storage()).toBeTruthy();
  });

  it('provides the browser localStorage through BROWSER_STORAGE', () => {
    expect(TestBed.inject(BROWSER_STORAGE)).toBe(localStorage);
  });
});
