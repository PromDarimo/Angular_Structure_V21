import { platformBrowser } from '@angular/platform-browser';
import { AppModule } from './app/app.module';

import { AllCommunityModule, ModuleRegistry } from 'ag-grid-community';
import { AllEnterpriseModule, LicenseManager } from 'ag-grid-enterprise';

ModuleRegistry.registerModules([
  AllCommunityModule,
  AllEnterpriseModule,
]);

// If you have a license:
LicenseManager.setLicenseKey('YOUR_LICENSE_KEY');

platformBrowser()
  .bootstrapModule(AppModule, {})
  .catch(err => console.error(err));