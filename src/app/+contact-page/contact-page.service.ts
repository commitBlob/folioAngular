// Core
import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

@Injectable()
export class ContactPageService {
  public submitForm(_formBody: any): Observable<any> {
    return of(null);
  }
}
