// Core
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { handleHttpError } from '../../shared/http/handle-http-error';

@Injectable()
export class ProjectDetailsService {
  private readonly handleError = handleHttpError;

  constructor(private http: HttpClient) {}

  getProjectDetails(projectId): Observable<any> {
    return this.http.get('./assets/data/projectdissimilar/project_details.json').pipe(
      map((res: any[]) => res.filter(item => String(item.id) === String(projectId))),
      catchError(this.handleError)
    );
  }
}
