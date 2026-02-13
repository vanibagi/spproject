import { Routes } from '@angular/router';

export const routes: Routes = [
 {
    path : 'mobiles',
loadcomponent: ()=> import('./mobiles/mobiles').then(m=>m.Mobiles)
 }

];
