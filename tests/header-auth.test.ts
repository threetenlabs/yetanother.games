import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { describe, it } from 'node:test';
import { headerAuthView, parseCachedHeaderUser } from '../src/games/platform/headerAuthCache.ts';

// Mike, 2026-12-26: "why does it show logged out on every menu click". Each page is a
// full load, and Firebase takes a moment to restore the session, so the header drew
// "Sign in" on every page before switching back to the avatar.
describe('header account button while sign-in is being restored', () => {
  const kip = { name: 'Kip', photoUrl: 'https://example.com/a.png', nameIsGenerated: false };

  it('shows the remembered player, not Sign in, before auth resolves', () => {
    const view = headerAuthView({ user: null, authResolved: false, cached: kip, hintSignedIn: true });
    assert.deepEqual(view, { kind: 'user', user: kip, fromCache: true });
  });

  it('shows nothing, not Sign in, when the last page was signed in but no profile is remembered', () => {
    assert.deepEqual(
      headerAuthView({ user: null, authResolved: false, cached: null, hintSignedIn: true }),
      { kind: 'pending' }
    );
  });

  it('still shows Sign in straight away to a visitor who was never signed in', () => {
    assert.deepEqual(
      headerAuthView({ user: null, authResolved: false, cached: null, hintSignedIn: false }),
      { kind: 'signin' }
    );
  });

  it('shows Sign in once auth has resolved to nobody, whatever was remembered', () => {
    assert.deepEqual(
      headerAuthView({ user: null, authResolved: true, cached: kip, hintSignedIn: true }),
      { kind: 'signin' }
    );
  });

  it('prefers the live player over the remembered one', () => {
    const live = { name: 'Helf' };
    assert.deepEqual(
      headerAuthView({ user: live, authResolved: true, cached: kip, hintSignedIn: true }),
      { kind: 'user', user: live, fromCache: false }
    );
  });

  it('ignores a missing or damaged remembered profile', () => {
    assert.equal(parseCachedHeaderUser(null), null);
    assert.equal(parseCachedHeaderUser('{not json'), null);
    assert.equal(parseCachedHeaderUser('{"name":"  "}'), null);
    assert.deepEqual(parseCachedHeaderUser('{"name":"Kip"}'), { name: 'Kip', photoUrl: undefined, nameIsGenerated: false });
  });

  it('the header remembers the player when signed in and forgets on sign-out', () => {
    const src = readFileSync(new URL('../src/games/platform/headerAuth.ts', import.meta.url), 'utf8');
    assert.match(src, /headerAuthView\(/);
    assert.match(src, /writeCachedHeaderUser\(user\)/);
    assert.match(src, /if \(!isSignedIn\) writeCachedHeaderUser\(null\)/);
  });
});
