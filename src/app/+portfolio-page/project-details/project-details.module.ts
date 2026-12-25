// Core
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

// App specific
import { ProjectDetailsComponent } from './project-details.component';
import { ProjectDetailsService } from './project-details.service';
import { SwipeDirective } from '../../shared/swipe/swipe.directive';

@NgModule({
  imports: [
    CommonModule,
    RouterModule
  ],
  declarations: [
    ProjectDetailsComponent,
    SwipeDirective
  ],
  exports: [
    ProjectDetailsComponent
  ],
  providers: [
    ProjectDetailsService
  ]
})
export class ProjectDetailsModule {
}
