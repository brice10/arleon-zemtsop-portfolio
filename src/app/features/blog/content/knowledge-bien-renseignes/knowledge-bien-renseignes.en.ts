import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PostShell } from '../../components/post-shell';

/** Article « knowledge-bien-renseignes » (EN). Le texte se modifie dans `knowledge-bien-renseignes.en.html` ; titre, date et média dans `data/posts.ts`. */
@Component({
  selector: 'app-knowledge-bien-renseignes-en',
  imports: [PostShell],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './knowledge-bien-renseignes.en.html',
})
export class KnowledgeBienRenseignesEn {}
