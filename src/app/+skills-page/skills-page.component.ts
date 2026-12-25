// Core
import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

// App specific
import { MetaTagsService } from '../shared/meta-tags/meta-tags.service';
import { SkillsPageService } from './skills-page.service';
import { SkillsInterface } from './skills.interface';

// Moment
import moment from 'moment';

@Component({
  selector: 'folio-skills',
  templateUrl: 'skills-page.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false
})
export class SkillsPageComponent implements OnInit {

  skills: SkillsInterface[] = [];
  fontAwesomeList: SkillsInterface[] = [];
  customIconsList: SkillsInterface[] = [];
  skillsContent: any;
  pageName = 'Skills';

  constructor(private skillsService: SkillsPageService,
              private metaTagsService: MetaTagsService,
              private title: Title,
              private meta: Meta) {
  }

  explodeSkillsList() {
    this.skills.forEach((value) => {
      value['font-awesome'] ? this.fontAwesomeList.push(value) : this.customIconsList.push(value);
    });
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
      this.explodeSkillsList();
    });
    this.skillsService.getSkillsContent().subscribe((res) => {
      this.skillsContent = res[0];
    });
  }

  setMetaData(): void {
    this.meta.addTag(this.metaTagsService.setMetaTag('description', `${this.pageName} Page`));
    this.title.setTitle(this.metaTagsService.setPageTitle(this.pageName));
    this.meta.addTag(this.metaTagsService.setContentType());
  }
}
