// Core
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { handleHttpError } from '../shared/http/handle-http-error';

// App specific
import { AiCapability, CertificationGroup, ClaudeSkill, SkillsInterface } from './skills.interface';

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

  getAiCapabilities(): Observable<AiCapability[]> {
    return this.http.get<AiCapability[]>('./assets/data/projectdissimilar/ai_capabilities.json').pipe(catchError(this.handleError));
  }

  getClaudeSkills(): Observable<ClaudeSkill[]> {
    return this.http.get<ClaudeSkill[]>('./assets/data/projectdissimilar/claude_skills.json').pipe(catchError(this.handleError));
  }

  getCertifications(): Observable<CertificationGroup[]> {
    return this.http.get<CertificationGroup[]>('./assets/data/projectdissimilar/certifications.json').pipe(catchError(this.handleError));
  }
}
