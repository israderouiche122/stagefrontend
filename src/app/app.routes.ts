import { Routes } from '@angular/router';
import { AccueilComponent } from './accueil/accueil.component';
import { PostuleComponent } from './postule/postule.component';
import { RechercheComponent } from './recherche/recherche.component';
import { NotificationComponent } from './notification/notification.component';
import { InscriptionComponent } from './inscription/inscription.component';

export const routes: Routes = [  
    { path: '', component: AccueilComponent },
    { path: 'accuille', component: AccueilComponent },
     { path: 'postule', component: PostuleComponent },
     { path: 'recherche', component: RechercheComponent },
     { path: 'notification', component: NotificationComponent },
     {  path: 'inscription', component: InscriptionComponent},
     { path: '', redirectTo: '/accuille', pathMatch: 'full' }
    ];

