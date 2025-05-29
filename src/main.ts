import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';

import { AppModule } from './app/app.module';
import { usuario } from 'globals/usuario';

if (usuario.id != '') {
  debugger
  console.log(usuario.id)
}


platformBrowserDynamic().bootstrapModule(AppModule)
  .catch(err => console.error(err));
