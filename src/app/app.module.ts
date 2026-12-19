// Core
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { BrowserModule, HammerModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';

// App specific
import { AppComponent } from './app.component';
import { BrowserDetectService } from './shared/browser-detect/browser-detect.service';
import { BrowserUnsupportedComponent } from './shared/browser-unsupported/browser-unsupported.component';
import { MaterialModule } from './shared/materialModule';
import { MetaTagsService } from './shared/meta-tags/meta-tags.service';
import { PageNotFoundModule } from './404-page/page-not-found.module';
import { routes } from './app.routes';
import { SharedModule } from './shared/shared.module';

// External
import 'hammerjs';

@NgModule({
  declarations: [
    AppComponent,
    BrowserUnsupportedComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    FormsModule,
    HttpClientModule,
    MaterialModule,
    PageNotFoundModule,
    // Written by the Angular 11 migration to keep the pre-v11 default. Every routerLink here is
    // relative to the root route and no parent is componentless, so 'corrected' would resolve identically.
    RouterModule.forRoot(routes, { relativeLinkResolution: 'legacy' }),
    SharedModule.forRoot(),
    HammerModule
  ],
  exports: [
    MaterialModule
  ],
  providers: [
    BrowserDetectService,
    MetaTagsService
  ],
  bootstrap: [AppComponent]
})
export class AppModule {}
