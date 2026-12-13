// Core
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { handleHttpError } from '../shared/http/handle-http-error';
import { SocialIcon } from './social-icon';

@Injectable()
export class AboutPageService {
  private readonly handleError = handleHttpError;

  constructor(private http: HttpClient) {}

  getImages(): Observable<any> {
    return this.http.get('./assets/data/projectdissimilar/profile_pictures.json').pipe(catchError(this.handleError));
  }

  getSocialIcons(): Observable<SocialIcon[]> {
    return this.http.get<SocialIcon[]>('./assets/data/projectdissimilar/social_icons.json').pipe(catchError(this.handleError));
  }
}
