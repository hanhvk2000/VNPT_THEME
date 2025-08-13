import { platformBrowser } from '@angular/platform-browser';
import { AppModule } from './app/app-module';
// import '@cds/core/app-layout/register.js';
import '@cds/core/badge/register.js';
import '@cds/core/button/register.js';  
import '@cds/core/icon/register.js';    
import '@cds/core/modal/register.js';
import '@cds/core/input/register.js';
import '@cds/core/forms/register.js';
import '@cds/core/global.min.css'; // Import CSS gốc
import '@cds/city/css/bundles/default.min.css'; // Theme City đẹp hơn
import '@cds/core/navigation/register.js';
import '@cds/core/styles/theme.dark.css';
import '@cds/core/select/register.js';
import '@cds/core/date/register.js';
import '@cds/core/time/register.js';


import { dashboardIcon, fileIcon,ClarityIcons, userIcon,noteIcon,trashIcon,plusIcon,timesIcon,plusCircleIcon,
  cogIcon,applicationsIcon, helpInfoIcon,lineChartIcon,storeIcon,floppyIcon,
  homeIcon} from '@cds/core/icon';

ClarityIcons.addIcons(userIcon,noteIcon,trashIcon,plusIcon,timesIcon,dashboardIcon, fileIcon,plusCircleIcon,cogIcon,floppyIcon
  ,applicationsIcon,homeIcon,helpInfoIcon,lineChartIcon,storeIcon,['my-square', '<svg viewBox="0 0 16 16"><rect x="0" y="0" width="16" height="16" /></svg>']
);
platformBrowser().bootstrapModule(AppModule, {
  ngZoneEventCoalescing: true,
})
  .catch(err => console.error(err));
