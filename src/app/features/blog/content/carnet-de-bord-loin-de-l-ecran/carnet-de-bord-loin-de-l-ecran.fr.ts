import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PostShell } from '../../components/post-shell';

/** Article « carnet-de-bord-loin-de-l-ecran » (FR). Le texte se modifie dans `carnet-de-bord-loin-de-l-ecran.fr.html` ; titre, date et média dans `data/posts.ts`. */
@Component({
  selector: 'app-carnet-de-bord-loin-de-l-ecran-fr',
  imports: [PostShell],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './carnet-de-bord-loin-de-l-ecran.fr.html',
})
export class CarnetDeBordLoinDeLEcranFr {}
