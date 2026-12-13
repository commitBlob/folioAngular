// Core
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { handleHttpError } from '../shared/http/handle-http-error';

@Injectable()
export class AboutPageService {
  private readonly handleError = handleHttpError;

  constructor(private http: HttpClient) {}

  getImages(): Observable<any> {
    return this.http.get('./assets/data/projectdissimilar/profile_pictures.json').pipe(catchError(this.handleError));
  }

  getSocialIcons(): Observable<any> {
    return this.http.get('./assets/data/projectdissimilar/social_icons.json').pipe(catchError(this.handleError));
  }
}
