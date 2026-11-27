import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PostShell } from '../../components/post-shell';

/** Article « ce-que-mon-article-ne-sait-pas-faire » (EN). Le texte se modifie dans `ce-que-mon-article-ne-sait-pas-faire.en.html` ; titre, date et média dans `data/posts.ts`. */
@Component({
  selector: 'app-ce-que-mon-article-ne-sait-pas-faire-en',
  imports: [PostShell],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './ce-que-mon-article-ne-sait-pas-faire.en.html',
})
export class CeQueMonArticleNeSaitPasFaireEn {}
