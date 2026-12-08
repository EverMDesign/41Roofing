import type { Photo } from '@/lib/workpress-types';

/**
 * Single "After" photo shown at the top of a project page when the project
 * has an after-tagged photo but no before-tagged photo (so no slider).
 * Also shows the combined "Before and After" image, which overrides both.
 *
 * Shown at the photo's own shape (height capped for tall photos). No "After" tag is
 * shown, since there is nothing to compare it against. See `getBeforeAfterPhotos()` in workpress-api.ts.
 */
export default function AfterPhoto({ after }: { after: Photo }) {
  return (
    <div className="mx-auto w-fit max-w-full overflow-hidden rounded-[10px]">
      <img
        src={after.url}
        alt={after.caption ?? (after.type === 'before_after' ? 'Before and after' : 'After')}
        className="block h-auto max-h-[80vh] w-auto max-w-full"
      />
    </div>
  );
}
