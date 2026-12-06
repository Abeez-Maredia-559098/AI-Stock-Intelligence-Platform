export async function measureSearchStep<T>(
  stage: string,
  operation: () => Promise<T>,
): Promise<T> {
  const started = performance.now();
  const result = await operation();
  const seconds = (performance.now() - started) / 1000;
  try {
    const previous = Number(localStorage.getItem(`search-duration:${stage}`));
    localStorage.setItem(
      `search-duration:${stage}`,
      String(previous > 0 ? previous * 0.5 + seconds * 0.5 : seconds),
    );
  } catch {
    /* Timing remains optional when storage is unavailable. */
  }
  return result;
}
