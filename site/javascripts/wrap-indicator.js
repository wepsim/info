function markWrappedLines() {
  document.querySelectorAll('.md-typeset pre > code > span[id^="__span"]').forEach(span => {
    const lineHeight = parseFloat(getComputedStyle(span).lineHeight);
    if (span.getBoundingClientRect().height > lineHeight * 1.4) {
      span.classList.add('is-wrapped');
    } else {
      span.classList.remove('is-wrapped');
    }
  });
}

window.addEventListener('load', markWrappedLines);
window.addEventListener('resize', markWrappedLines);
if (typeof document$ !== "undefined") {
  document$.subscribe(markWrappedLines);
}

