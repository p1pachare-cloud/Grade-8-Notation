export function notifyLessonComplete({ xp, totalStars, badges }) {
  try {
    if (typeof window !== 'undefined' && window.parent && window.parent !== window) {
      window.parent.postMessage(
        {
          type: 'INTELLIA_LESSON_COMPLETE',
          lesson: 'grade-8-notation',
          xp,
          stars: totalStars,
          badges,
        },
        'https://intelliasg.com'
      );
    }
  } catch {
    // Safe no-op when embedded cross-origin or standalone
  }
}

