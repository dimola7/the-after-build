import { exitPreview } from '@/app/(frontend)/preview/actions'

/** Reminds editors that they are looking at unpublished changes. */
export function PreviewBar() {
  return (
    <div className="flex items-center justify-between gap-4 bg-ink px-5 py-2 text-sm text-surface">
      <p>Preview: this page may include unpublished changes.</p>
      <form action={exitPreview}>
        <button
          type="submit"
          className="min-h-11 cursor-pointer font-semibold whitespace-nowrap underline"
        >
          Exit preview
        </button>
      </form>
    </div>
  )
}
