import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PostShell } from '../../components/post-shell';

/** Article « ce-que-mon-article-ne-sait-pas-faire » (FR). Le texte se modifie dans `ce-que-mon-article-ne-sait-pas-faire.fr.html` ; titre, date et média dans `data/posts.ts`. */
@Component({
  selector: 'app-ce-que-mon-article-ne-sait-pas-faire-fr',
  imports: [PostShell],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './ce-que-mon-article-ne-sait-pas-faire.fr.html',
})
export class CeQueMonArticleNeSaitPasFaireFr {}
