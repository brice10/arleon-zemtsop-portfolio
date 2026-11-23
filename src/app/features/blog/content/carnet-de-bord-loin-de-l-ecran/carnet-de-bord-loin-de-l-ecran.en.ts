import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PostShell } from '../../components/post-shell';

/** Article « carnet-de-bord-loin-de-l-ecran » (EN). Le texte se modifie dans `carnet-de-bord-loin-de-l-ecran.en.html` ; titre, date et média dans `data/posts.ts`. */
@Component({
  selector: 'app-carnet-de-bord-loin-de-l-ecran-en',
  imports: [PostShell],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './carnet-de-bord-loin-de-l-ecran.en.html',
})
export class CarnetDeBordLoinDeLEcranEn {}
