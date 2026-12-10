import { describe, expect, it } from 'vitest';
import {
  apiHostname,
  resolveApiBaseUrl,
  resolveReverbHost,
  resolveReverbPort,
  resolveReverbScheme,
} from './apiBase';

describe('apiHostname', () => {
  it('prefixes api. and strips www', () => {
    expect(apiHostname('uwinmax.eu')).toBe('api.uwinmax.eu');
    expect(apiHostname('www.uwinmax.eu')).toBe('api.uwinmax.eu');
    expect(apiHostname('api.uwinmax.com')).toBe('api.uwinmax.com');
  });

  it('maps dev. hosts to api-dev. (not api.dev.)', () => {
    expect(apiHostname('dev.uwinmax.com')).toBe('api-dev.uwinmax.com');
    expect(apiHostname('www.dev.uwinmax.com')).toBe('api-dev.uwinmax.com');
    expect(apiHostname('api-dev.uwinmax.com')).toBe('api-dev.uwinmax.com');
  });
});

describe('resolveApiBaseUrl', () => {
  it('uses override in dev', () => {
    expect(
      resolveApiBaseUrl({
        hostname: 'uwinmax.eu',
        protocol: 'https:',
        isDev: true,
        override: 'http://localhost:8000/api/v1',
      }),
    ).toBe('http://localhost:8000/api/v1');
  });

  it('derives api host in production', () => {
    expect(
      resolveApiBaseUrl({
        hostname: 'www.uwinmax.eu',
        protocol: 'https:',
        isDev: false,
      }),
    ).toBe('https://api.uwinmax.eu/api/v1');
  });

  it('derives api-dev host for deployed dev. domains', () => {
    expect(
      resolveApiBaseUrl({
        hostname: 'dev.uwinmax.com',
        protocol: 'https:',
        isDev: false,
      }),
    ).toBe('https://api-dev.uwinmax.com/api/v1');
  });

  it('uses override for localhost / IP even when not DEV', () => {
    expect(
      resolveApiBaseUrl({
        hostname: '10.10.51.60',
        protocol: 'http:',
        isDev: false,
        override: 'http://10.10.51.60:8000/api/v1',
      }),
    ).toBe('http://10.10.51.60:8000/api/v1');
  });
});

describe('resolveReverb*', () => {
  it('derives wss settings from page host in production', () => {
    expect(resolveReverbHost({ hostname: 'uwinmax.co', isDev: false })).toBe('api.uwinmax.co');
    expect(
      resolveReverbScheme({ hostname: 'uwinmax.co', protocol: 'https:', isDev: false }),
    ).toBe('https');
    expect(resolveReverbPort({ hostname: 'uwinmax.co', protocol: 'https:', isDev: false })).toBe(
      443,
    );
  });
});
