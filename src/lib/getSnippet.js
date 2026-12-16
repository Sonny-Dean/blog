  export function getSnippet(body, query) {
    
    let qIndex = body.toLowerCase().indexOf(query);
    let startIndex = body.lastIndexOf(". ", qIndex) + 1;

    let ellipses;
    if (qIndex - startIndex > 100) {
      startIndex = body.indexOf(" ", qIndex - 75);
      ellipses = true;
    }

    const endIndex = startIndex + 200;
    let snippet = body.slice(startIndex, endIndex);

    if (ellipses)
      snippet = "..." + snippet.trim();
    return snippet;
  }