import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app.component';
import { provideHttpClient } from '@angular/common/http';

bootstrapApplication(AppComponent, {
  ...appConfig,  // Spread your existing config
  providers: [
    ...(appConfig.providers || []), // Include existing providers if any
    provideHttpClient() // Add HttpClient provider
  ]
}).catch((err) => console.error(err));