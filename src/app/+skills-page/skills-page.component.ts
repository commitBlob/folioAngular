// Core
import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

// App specific
import { MetaTagsService } from '../shared/meta-tags/meta-tags.service';
import { SkillsPageService } from './skills-page.service';
import { AiCapability, CertificationGroup, ClaudeSkill, SkillGroup, SkillsInterface } from './skills.interface';

// Moment
import moment from 'moment';

const SKILL_GROUPS: Pick<SkillGroup, 'category' | 'title'>[] = [
  { category: 'ai', title: 'Applied AI' },
  { category: 'architecture', title: 'Architecture' },
  { category: 'consulting', title: 'Consulting and leadership' },
  { category: 'engineering', title: 'Engineering' },
  { category: 'cloud', title: 'Cloud and delivery' }
];

@Component({
  selector: 'folio-skills',
  templateUrl: 'skills-page.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false
})
export class SkillsPageComponent implements OnInit {

  skills: SkillsInterface[] = [];
  skillGroups: SkillGroup[] = [];
  aiCapabilities: AiCapability[] = [];
  claudeSkills: ClaudeSkill[] = [];
  certifications: CertificationGroup[] = [];
  certificationCount = 0;
  skillsContent: any;
  pageName = 'Skills';

  constructor(private skillsService: SkillsPageService,
              private metaTagsService: MetaTagsService,
              private title: Title,
              private meta: Meta) {
  }

  groupSkills(): void {
    this.skillGroups = SKILL_GROUPS
      .map(group => ({ ...group, skills: this.skills.filter(skill => skill.category === group.category) }))
      .filter(group => group.skills.length > 0);
  }

  convertMonths(months) {
    switch (true) {
      case months < 10:
        return months + ' m';
      case months < 12:
        return '1 y';
      default:
        // round to one decimal
        let years = Math.round((months / 12) * 10) / 10;
        return years + ' y';
    }
  }

  calculateExperience(startDate) {
    let momentObj = moment(startDate, 'DD-MM-YYYY');
    let duration = moment().diff(momentObj, 'months');
    switch (true) {
      case duration < 10:
        return duration + ' m';
      case duration < 12:
        return '1 y';
      default:
        let years = Math.round(duration / 12);
        return years + ' y';
    }
  }

  ngOnInit(): void {
    this.setMetaData();
    this.skillsService.getSkillsList().subscribe((res) => {
      this.skills = res;
      this.groupSkills();
    });
    this.skillsService.getSkillsContent().subscribe((res) => {
      this.skillsContent = res[0];
    });
    this.skillsService.getAiCapabilities().subscribe((res) => {
      this.aiCapabilities = res;
    });
    this.skillsService.getClaudeSkills().subscribe((res) => {
      this.claudeSkills = res;
    });
    this.skillsService.getCertifications().subscribe((res) => {
      this.certifications = res;
      this.certificationCount = res.reduce((total, group) => total + group.items.length, 0);
    });
  }

  setMetaData(): void {
    this.meta.addTag(this.metaTagsService.setMetaTag('description', `${this.pageName} Page`));
    this.title.setTitle(this.metaTagsService.setPageTitle(this.pageName));
    this.meta.addTag(this.metaTagsService.setContentType());
  }
}
