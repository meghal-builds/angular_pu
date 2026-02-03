import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';

bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));


  // main file without html and css
  // this file used for logic part
  // App is your root component
  
  // component
  // logic // ui // style
  // class of typescript