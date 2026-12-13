// Core
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { handleHttpError } from '../shared/http/handle-http-error';

@Injectable()
export class ExperiencePageService {
  private readonly handleError = handleHttpError;

  constructor(private http: HttpClient) {}

  getProjectsList(): Observable<any> {
    return this.http.get('./assets/data/projectdissimilar/projects.json').pipe(
      map((res: any[]) => ({ payload: res })),
      catchError(this.handleError)
    );
  }

  getPositions(): Observable<any> {
    return this.http.get('./assets/data/projectdissimilar/positions.json').pipe(catchError(this.handleError));
  }

  getEducation(): Observable<any> {
    return this.http.get('./assets/data/projectdissimilar/education.json').pipe(catchError(this.handleError));
  }

  getCareerProgression(): Observable<any> {
    return this.http.get('./assets/data/projectdissimilar/career_progression.json').pipe(catchError(this.handleError));
  }
}
