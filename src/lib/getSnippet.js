  export function getSnippet(body, query) {
    query = " " + query + " ";
    let qIndex = body.toLowerCase().indexOf(query);
    let startIndex = body.lastIndexOf(". ", qIndex) + 1;

    let ellipses;
    if (qIndex - startIndex > 100) {
      startIndex = body.indexOf(" ", qIndex - 75);
      ellipses = true;
    }

    const endIndex = startIndex + 200;

    let before = body.slice(startIndex, qIndex);
    let match = body.slice(qIndex, qIndex + query.length);
    match = match.trim();
    let after = body.slice(qIndex + query.length, endIndex);

    if (ellipses)
      before = "..." + before.trim();

    const array = [before, match, after]

    return array;
  }