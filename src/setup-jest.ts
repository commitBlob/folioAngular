// Jest setup — replaces the Karma-specific src/test.ts.
// Bootstraps the Angular testing environment, zone patches and browser mocks.
import { setupZoneTestEnv } from 'jest-preset-angular/setup-env/zone';
import './setup-jest-global-mocks';

setupZoneTestEnv();
