// require.context is a Metro feature; kept in a .js file so TS doesn't need to
// type it. Discovers every *.stories.tsx under ./components. The HOST builds
// this (the tool stays path-agnostic) and passes it to fromRequireContext().
export const previewCtx = require.context('./components', true, /\.stories\.tsx$/);
