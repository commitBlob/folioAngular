// Core
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { handleHttpError } from '../shared/http/handle-http-error';

@Injectable()
export class FaqsPageService {
  private readonly handleError = handleHttpError;

  constructor( private http: HttpClient) {
  }

  getFaqs(): Observable<any> {
    return this.http.get('./assets/data/projectdissimilar/faqs_list.json').pipe(catchError(this.handleError));
  }
}
