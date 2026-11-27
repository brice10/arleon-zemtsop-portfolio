import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PostShell } from '../../components/post-shell';

/** Article « arbre-premier-redoux » (FR). Le texte se modifie dans `arbre-premier-redoux.fr.html` ; titre, date et média dans `data/posts.ts`. */
@Component({
  selector: 'app-arbre-premier-redoux-fr',
  imports: [PostShell],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './arbre-premier-redoux.fr.html',
})
export class ArbrePremierRedouxFr {}
