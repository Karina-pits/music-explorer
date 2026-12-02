import { useState } from 'react'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import type { Playlist } from '@/domain/music'
import { getErrorMessage } from '@/shared/api/errors'
import { Dialog } from '@/shared/ui/Dialog'
import { FormField } from '@/shared/ui/FormField'
import { playlistSchema } from '../model/playlistSchema'
import type { PlaylistFormData } from '../model/playlistSchema'
import './PlaylistFormDialog.scss'
//один діалог для створення й редагування (mode).
//  Форма RHF + Zod, під час відправлення fieldset 
// disabled блокує поля, кнопка «Збереження...». 
// Помилка від сервера/домену (дублікат) показується 
// в формі; введені дані лишаються;
interface PlaylistFormDialogProps {
  open: boolean
  mode: 'create' | 'edit'
  playlist?: Playlist
  onClose: () => void
  /** Має кинути помилку, якщо операція не вдалась; після успіху батько сам закриває вікно */
  onSubmit: (data: PlaylistFormData) => Promise<void>
}

type ContentProps = Omit<PlaylistFormDialogProps, 'open'>

/** Форма монтується лише коли вікно відкрите, тому щоразу стартує зі свіжими значеннями */
function PlaylistFormContent({ mode, playlist, onClose, onSubmit }: ContentProps) {
  const isEdit = mode === 'edit'
  const [submitError, setSubmitError] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<PlaylistFormData>({
    resolver: zodResolver(playlistSchema),
    defaultValues: {
      name: isEdit && playlist ? playlist.name : '',
      description: isEdit && playlist ? playlist.description : '',
    },
  })

  const submit = handleSubmit(async (data) => {
    setSubmitError(null)
    try {
      await onSubmit(data)
    } catch (error) {
      setSubmitError(getErrorMessage(error))
    }
  })

  return (
    <form className="playlist-form" onSubmit={submit} noValidate>
      <fieldset className="playlist-form__fieldset" disabled={isSubmitting}>
        <FormField id="playlist-name" label="Назва *" error={errors.name?.message}>
          <input
            id="playlist-name"
            className="form-field__control"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'playlist-name-error' : undefined}
            {...register('name')}
          />
        </FormField>

        <FormField id="playlist-description" label="Опис" error={errors.description?.message}>
          <textarea
            id="playlist-description"
            className="form-field__control"
            rows={3}
            aria-invalid={Boolean(errors.description)}
            aria-describedby={errors.description ? 'playlist-description-error' : undefined}
            {...register('description')}
          />
        </FormField>
      </fieldset>

      {submitError && (
        <p className="playlist-form__error" role="alert">
          Не вдалося зберегти: {submitError}
        </p>
      )}

      <div className="playlist-form__actions">
        <button type="button" className="button button--secondary" onClick={onClose}>
          Скасувати
        </button>
        <button type="submit" className="button button--primary" disabled={isSubmitting}>
          {isSubmitting ? 'Збереження...' : isEdit ? 'Зберегти' : 'Створити'}
        </button>
      </div>
    </form>
  )
}

/** Один діалог для створення та редагування плейлиста */
export function PlaylistFormDialog({ open, mode, playlist, onClose, onSubmit }: PlaylistFormDialogProps) {
  return (
    <Dialog open={open} title={mode === 'edit' ? 'Редагування плейлиста' : 'Новий плейлист'} onClose={onClose}>
      <PlaylistFormContent mode={mode} playlist={playlist} onClose={onClose} onSubmit={onSubmit} />
    </Dialog>
  )
}
