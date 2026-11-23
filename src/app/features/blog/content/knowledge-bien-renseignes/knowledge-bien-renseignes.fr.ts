import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PostShell } from '../../components/post-shell';

/** Article « knowledge-bien-renseignes » (FR). Le texte se modifie dans `knowledge-bien-renseignes.fr.html` ; titre, date et média dans `data/posts.ts`. */
@Component({
  selector: 'app-knowledge-bien-renseignes-fr',
  imports: [PostShell],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './knowledge-bien-renseignes.fr.html',
})
export class KnowledgeBienRenseignesFr {}
