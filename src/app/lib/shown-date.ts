/** When readers got this version: the last save, or the scheduled moment. */
export function shownDate(blog: {
  updatedAt: Date;
  publishAt: Date | null;
}): Date {
  return blog.publishAt && blog.publishAt > blog.updatedAt
    ? blog.publishAt
    : blog.updatedAt;
}
