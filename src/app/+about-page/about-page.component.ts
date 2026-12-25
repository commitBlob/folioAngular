// Core
import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { forkJoin } from 'rxjs';
import { Router } from '@angular/router';
import { Meta, Title } from '@angular/platform-browser';

// App specific
import { AboutPageService } from './about-page.service';
import { MetaTagsService } from '../shared/meta-tags/meta-tags.service';
import { profile } from '../shared/profile/profile';
import { SOCIAL_ICON_TYPES, SocialIcon } from './social-icon';

// Moment
import moment from 'moment';

@Component({
  selector: 'folio-about',
  templateUrl: 'about-page.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false
})
export class AboutPageComponent implements OnInit {
  age: number;
  isLoading = true;
  pageName = 'About';
  profile = profile;

  profilePictures = [];
  socialIcons: SocialIcon[] = [];

  bouncer = '';

  constructor(private aboutMeService: AboutPageService,
              private router: Router,
              private title: Title,
              private meta: Meta,
              private metaTagsService: MetaTagsService) {
  }

  bounceImage(event): void {
    this.bouncer = event.type === 'mouseover' ? 'bounce-out' : 'no-bounce';
  }

  generateImage(image): string {
    return 'data:image/jpeg;base64,' + image;
  }

  doNavigate(route): void {
    this.router.navigate([route]);
  }

  ngOnInit(): void {
    this.setMetaData();
    this.calculateAge();
    forkJoin([
      this.aboutMeService.getImages(),
      this.aboutMeService.getSocialIcons()
    ]).subscribe( (res) => {
      this.profilePictures = res[0];
      this.socialIcons = res[1];
      this.reportUnknownSocialTypes(this.socialIcons);
      this.isLoading = false;
    });
  }

  /** Unknown types render no link; say so loudly instead of guessing a behaviour. */
  reportUnknownSocialTypes(icons: SocialIcon[]): void {
    icons
      .filter((icon) => SOCIAL_ICON_TYPES.indexOf(icon.type) === -1)
      .forEach((icon) => console.error(
        `Unknown social icon type "${icon.type}" for "${icon.name}"; expected one of ${SOCIAL_ICON_TYPES.join(', ')}`));
  }

  setMetaData(): void {
    this.meta.addTag(this.metaTagsService.setDescriptionMetaTag());
    this.title.setTitle(this.metaTagsService.setPageTitle(this.pageName));
    this.meta.addTag(this.metaTagsService.setContentType());
    this.meta.addTag(this.metaTagsService.setTwitterCard());
    this.setOpenGraphMetaData();
    this.setTwitterMetaData();
  }

  setOpenGraphMetaData(): void {
    this.meta.addTag(this.metaTagsService.setMetaTag('og:title', this.metaTagsService.setPageTitle(this.pageName)));
    this.meta.addTag(this.metaTagsService.setMetaTag('og:type', 'website'));
    this.meta.addTag(this.metaTagsService.setMetaTag('og:url', this.profile.siteUrl));
    this.meta.addTag(this.metaTagsService.setMetaTag('og:image', this.profile.ogImage));
    this.meta.addTag(this.metaTagsService.setMetaTag('og:description', this.metaTagsService.setDescriptionMetaTag().content));
  }

  setTwitterMetaData(): void {
    this.meta.addTags([
      this.metaTagsService.setMetaTag('twitter:card', 'summary_large_image'),
      this.metaTagsService.setMetaTag('twitter:url', this.profile.siteUrl),
      this.metaTagsService.setMetaTag('twitter:title', this.metaTagsService.setPageTitle(this.pageName)),
      this.metaTagsService.setMetaTag('twitter:description', this.metaTagsService.setDescriptionMetaTag().content),
      this.metaTagsService.setMetaTag('twitter:image', this.profile.ogImage)
    ]);
  }

  calculateAge(): void {
    this.age = moment().diff('1992-05-11', 'years');
  }

}
