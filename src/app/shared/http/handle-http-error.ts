// Core
import { Observable, throwError } from 'rxjs';

/**
 * Shared catchError handler for the static-JSON services. Logs, then rethrows an Error (not a bare string)
 * so subscribers and the console get a stack trace.
 */
export function handleHttpError(error: any): Observable<never> {
  const errMsg = (error.message) ? error.message :
    error.status ? `${error.status} - ${error.statusText}` : 'Server error';
  console.error('Whoops, something went wrong', errMsg);
  return throwError(new Error(errMsg));
}
