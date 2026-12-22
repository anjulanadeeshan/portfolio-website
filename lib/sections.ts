// Home page sections with their own address, such as /contact. The address is also the id of the section.
// "projects" is not one of them: /projects is a page of its own.
export const sections = ["about", "stack", "experience", "contact"];

export const isHome = (pathname: string) => pathname === "/" || sections.includes(pathname.slice(1));

// Runs in the page: opens /contact at its section while loading. After a reload the browser restores the position itself.
export const openAtSection = `(function(){var n=performance.getEntriesByType("navigation")[0];if(n&&n.type!=="navigate")return;var s=location.pathname.slice(1);if(${JSON.stringify(sections)}.indexOf(s)<0)return;var e=document.getElementById(s);if(e)e.scrollIntoView({behavior:"instant"})})()`;
