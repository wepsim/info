
function markWrappedLines() {
  const lines = document.querySelectorAll('.md-typeset pre > code > span[id^="__span"], .md-typeset pre > code > span');

  lines.forEach(span => {
    const style = getComputedStyle(span);
    const fontSize = parseFloat(style.fontSize) || 13.6;
    const lineHeight = parseFloat(style.lineHeight) || (fontSize * 1.4);

    if (span.getBoundingClientRect().height > lineHeight * 1.3) {
      span.classList.add('is-wrapped');
    } else {
      span.classList.remove('is-wrapped');
    }
  });
}

document.addEventListener('DOMContentLoaded', markWrappedLines);
window.addEventListener('load', markWrappedLines);
window.addEventListener('resize', markWrappedLines);
if (typeof document$ !== "undefined") {
  document$.subscribe(markWrappedLines);
}

