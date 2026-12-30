/** The editor stores long text as one block, with an empty line between paragraphs. */
export const toParagraphs = (text) =>
  text.split(/\n\s*\n/).filter((paragraph) => paragraph.trim());
