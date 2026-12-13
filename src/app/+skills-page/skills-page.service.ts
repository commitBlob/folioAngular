// Core
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { handleHttpError } from '../shared/http/handle-http-error';

// App specific
import { SkillsInterface } from './skills.interface';

@Injectable()
export class SkillsPageService {
  private readonly handleError = handleHttpError;

  constructor(private http: HttpClient) {}

  getSkillsList(): Observable<SkillsInterface[]> {
    return this.http.get<SkillsInterface[]>('./assets/data/projectdissimilar/skills_list.json').pipe(catchError(this.handleError));
  }

  getSkillsContent(): Observable<any> {
    return this.http.get('./assets/data/projectdissimilar/skills_content.json').pipe(catchError(this.handleError));
  }
}

