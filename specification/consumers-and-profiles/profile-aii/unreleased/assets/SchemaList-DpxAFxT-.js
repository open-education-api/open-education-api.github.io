import{n as e}from"./joinUrl-4rgNjnq7.js";import{r as t,t as n}from"./Heading-ZUvDBkzw.js";import{h as r}from"./dist-BmLa_FHw.js";import{t as i}from"./Button-DFgRuLzE.js";import{n as a,r as o,t as s}from"./Collapsible-BY0WxMZE.js";import{t as c}from"./Toc-DhB8hAXh.js";import{n as l,r as u,t as d}from"./gql-03u1lJwz.js";import{t as f}from"./slugify-bXvLWs_E.js";import{_ as p,s as m}from"./openapi-DSRHJntV.js";import{t as h}from"./SchemaView-6XtQXUcL.js";import{t as g}from"./jsx-runtime-lTuChwRC.js";var _=g(),v=d(`
  query GetSchemas($input: JSON!, $type: SchemaType!) {
    schema(input: $input, type: $type) {
      title
      description
      summary
      components {
        schemas {
          name
          schema
          extensions
        }
      }
    }
  }
`);function y(){let{input:d,type:g,versions:y,version:b,options:x}=m(),S=p(v,{input:d,type:g}),{data:C}=e(S),w=C.schema.title,T=C.schema.components?.schemas??[],E=Object.entries(y).length>1,D=x?.showVersionSelect===`always`||E&&x?.showVersionSelect!==`hide`;return T.length?(0,_.jsxs)(`div`,{className:`grid grid-cols-(--sidecar-grid-cols) gap-8 justify-between`,"data-pagefind-filter":`section:openapi`,"data-pagefind-meta":`section:openapi`,children:[(0,_.jsx)(u,{name:`category`,children:w}),(0,_.jsxs)(t,{children:[(0,_.jsxs)(`title`,{children:[`Schemas `,D?b:``]}),(0,_.jsx)(`meta`,{name:`description`,content:`List of schemas used by the API.`})]}),(0,_.jsxs)(`div`,{className:`pt-(--padding-content-top) pb-(--padding-content-bottom)`,children:[(0,_.jsx)(l,{title:w,heading:`Schemas`}),(0,_.jsx)(`hr`,{className:`my-8`}),(0,_.jsx)(`div`,{className:`flex flex-col gap-y-5`,children:T.map(e=>(0,_.jsxs)(s,{className:`group`,defaultOpen:!0,children:[(0,_.jsxs)(n,{registerNavigationAnchor:!0,level:2,className:`flex items-center gap-1 justify-between w-fit`,id:f(e.name),children:[e.name,` `,(0,_.jsx)(o,{asChild:!0,children:(0,_.jsx)(i,{variant:`ghost`,size:`icon`,className:`size-6`,children:(0,_.jsx)(r,{size:16,className:`group-data-[state=open]:rotate-90 transition cursor-pointer`})})})]}),(0,_.jsx)(a,{className:`mt-4 CollapsibleContent`,children:(0,_.jsx)(h,{schema:e.schema,hideRootRef:!0})})]},e.name))})]}),(0,_.jsx)(c,{entries:T.map(e=>({id:f(e.name),text:e.name,depth:1}))})]}):(0,_.jsxs)(`div`,{children:[(0,_.jsxs)(t,{children:[(0,_.jsxs)(`title`,{children:[`Schemas `,D?b:``]}),(0,_.jsx)(`meta`,{name:`description`,content:`List of schemas used by the API.`})]}),`No schemas found`]})}export{y as SchemaList};
//# sourceMappingURL=SchemaList-DpxAFxT-.js.map