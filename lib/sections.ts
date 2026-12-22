// Home page sections with their own address, such as /contact. The address is also the id of the section.
// "projects" is not one of them: /projects is a page of its own.
export const sections = ["about", "stack", "experience", "contact"];

export const isHome = (pathname: string) => pathname === "/" || sections.includes(pathname.slice(1));
