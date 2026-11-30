import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PostShell } from '../../components/post-shell';

/** Article « medaille-d-or-note-aux-employeurs » (FR). Le texte se modifie dans `medaille-d-or-note-aux-employeurs.fr.html` ; titre, date et média dans `data/posts.ts`. */
@Component({
  selector: 'app-medaille-d-or-note-aux-employeurs-fr',
  imports: [PostShell],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './medaille-d-or-note-aux-employeurs.fr.html',
})
export class MedailleDOrNoteAuxEmployeursFr {}
