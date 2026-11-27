import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PostShell } from '../../components/post-shell';

/** Article « arbre-premier-redoux » (EN). Le texte se modifie dans `arbre-premier-redoux.en.html` ; titre, date et média dans `data/posts.ts`. */
@Component({
  selector: 'app-arbre-premier-redoux-en',
  imports: [PostShell],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './arbre-premier-redoux.en.html',
})
export class ArbrePremierRedouxEn {}
