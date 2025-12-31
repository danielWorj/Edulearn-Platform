import { Routes } from '@angular/router';
import { Acceuil } from './Components/acceuil/acceuil';
import { Enseignants } from './Components/enseignants/enseignants';
import { upload } from './Composants/upload/upload';
import { MarketPlace } from './Components/market-place/market-place';
import { OffreReptition } from './Components/offre-reptition/offre-reptition';

export const routes: Routes = [
    {
        path: '',
        component : Acceuil
    }, 
    {
        path: 'home',
        component : Acceuil
    }, 
     
    {
        path: 'enseignants',
        component : Enseignants
    }, 
    {
        path: 'marketplace',
        component : MarketPlace
    }, 
    {
        path: 'offre-repetition',
        component : OffreReptition
    }, 
    {
        path: 'upload',
        component : upload
    }
];
