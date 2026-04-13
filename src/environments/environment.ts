// This file can be replaced during build by using the `fileReplacements` array.
// `ng build` replaces `environment.ts` with `environment.prod.ts`.
// The list of file replacements can be found in `angular.json`.

import { EnvironmentInterface } from './environment.interface';

export const environment: EnvironmentInterface = {
  production: false,
  apiUrl: 'https://api-enigma.gmf-aeroasia.co.id',
  keycloakUrl: 'https://dev-auth.gmf-aeroasia.co.id/auth',
  // keycloakUrl: 'http://172.16.41.122:8080',
  // xpream: {
  //   filters: {
  //     columns: {
  //       trackingStatus: {
  //         done: 'DONE',
  //         withdrawn: 'WITHDRAWN',
  //         open: 'OPEN',
  //         'waiting material': 'WAITING MATERIAL',
  //         progress: 'PROGRESS'
  //       },
  //       consumeStatus: {
  //         y: 'Consumed',
  //         n: 'Unconsumed',
  //         'null': 'null',
  //       },
  //       completeStatus: {
  //         complete: 'COMPLETE',
  //         incomplete: 'INCOMPLETE'
  //       }
  //     }
  //   }
  // },
  baseUrl: 'https://enigma.gmf-aeroasia.co.id',
  logger: ['error', 'log', 'warn', 'debug'],
  localKey: 'st+NnHcipOHKvd0WCcBjqLKbo9nV8sY0',
  realm: 'engine-measurement',
  keycloakClientId: 'engine-measurement',
};

/*
 * For easier debugging in development mode, you can import the following file
 * to ignore zone related error stack frames such as `zone.run`, `zoneDelegate.invokeTask`.
 *
 * This import should be commented out in production mode because it will have a negative impact
 * on performance if an error is thrown.
 */
// import 'zone.js/plugins/zone-error';  // Included with Angular CLI.
