const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./createServer-C-a3LRo0.js","./rolldown-runtime-BWaJ3C7D.js","./slugify-bXvLWs_E.js","./constants-DezTRlnT.js","./preload-helper-CRzLMJPS.js","./OasProvider-P-ZWGgF7.js","./react-CaKr0epQ.js","./components-TsdPOR3K.js","./joinUrl-4rgNjnq7.js","./dist-DUEm_yE7.js","./jsx-runtime-lTuChwRC.js","./cn-D0T3A-kS.js","./OperationList-moxLHjuW.js","./Heading-ZUvDBkzw.js","./ViewportAnchorContext-DheOFnmb.js","./createLucideIcon-dpyInQuO.js","./DropdownMenu-BMV4qu2I.js","./dist-D4lTProV.js","./Button-DFgRuLzE.js","./dist-BmLa_FHw.js","./dist-CM7iNmXn.js","./dist-BxNWheI_.js","./utils-BldaduoT.js","./useQuery-C80RmBxz.js","./Markdown-Cc3vfX1s.js","./lib-BttBLMlh.js","./lib-DncZjrLN.js","./lib-D3bephZz.js","./lib-BGbf_hZX.js","./shiki-constants-22B2S7WS.js","./shiki-V1QWJG6B.js","./useHighlighter-BmHw8Ike.js","./Typography-CWhGWm1z.js","./gql-fCVA7XP7.js","./lib-Csp2nZ9O.js","./copy-souHI26G.js","./chevron-down-Df01jMdb.js","./Select-BfPGEQc9.js","./useCopyToClipboard-ApE8n7o4.js","./AiAssistantMenuItems-BYawyuoq.js","./schemas-XSOqe8-0.js","./Pagination-CAGoiYbD.js","./Input-j-J7xA1n.js","./Popover-iCeSk08N.js","./PlaygroundDialog-BltXZY2K.js","./dist-CbixWq7j.js","./Dialog-Bq9iLBaw.js","./dist-Dm34D22j.js","./react-nprogress-CQdvpbEr.js","./Collapsible-BY0WxMZE.js","./Tooltip-B6WwdbYK.js","./securityCredentialsStore-DsccqSie.js","./state-ghf9JALN.js","./shield-check-Dy-zZN8x.js","./lock-Bhwowgbp.js","./log-out-B_KVu_nt.js","./fileUtils-DThxZXuU.js","./Card-Cphw1uiE.js","./dist-BafX0xnG.js","./Alert-sfoz3iEX.js","./SyntaxHighlight-CdstrJrp.js","./CodeBlock-C1vLS6VD.js","./Badge-Bl8lNEbS.js","./Separator-fSPbYnAB.js","./dist-DNhbkDJQ.js","./SchemaView-6XtQXUcL.js","./Item-B6wsGH5a.js","./InlineCode-BuF3KTt6.js","./sanitizeMarkdownForMetatag-qCEHUxvA.js","./Callout-CU-YDDLO.js","./useApiIdentitySelection-BSBqxEey.js","./useWarmupSchema-4xDLehI8.js","./SchemaList-xirEl2WM.js","./Toc-DhB8hAXh.js","./AnchorLink-DVd4ITx5.js","./es-DgAtWTG-.js","./InputGroup-ChZpdD2h.js","./SchemaInfo-8h7e5BUg.js","./sidebarStore-BI98X_q7.js","./McpCatalog-CX-_rDWs.js","./PlaygroundDialog-B8jvN2Zi.js"])))=>i.map(i=>d[i]);
import{a as e}from"./rolldown-runtime-BWaJ3C7D.js";import{t}from"./createLucideIcon-dpyInQuO.js";import{t as n}from"./react-CaKr0epQ.js";import{K as r,R as i,U as a,g as o,n as s,t as c,u as l}from"./joinUrl-4rgNjnq7.js";import{t as u}from"./Button-DFgRuLzE.js";import{t as d}from"./invariant-Btg-HG37.js";import{t as f}from"./preload-helper-CRzLMJPS.js";import{t as p}from"./jsx-runtime-lTuChwRC.js";import{t as m}from"./components-TsdPOR3K.js";var h={name:`circle-play`,size:24,node:[[`path`,{d:`M9 9.003a1 1 0 0 1 1.517-.859l4.997 2.997a1 1 0 0 1 0 1.718l-4.997 2.997A1 1 0 0 1 9 14.996z`,key:`kmsa83`}],[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}]],aliases:[`play-circle`]};h.node;var g=t(h),_,v={},y=e=>{if(e.errors?.[0])throw new d(e.errors[0].message,{developerHint:"Check your configuration value `apis.type` and `apis.input` in the Zudoku config."})},ee=class{config;constructor(e){e.schemaImports&&Object.assign(v,e.schemaImports),this.config=e}#e=async()=>(_||=f(()=>import(`./createServer-C-a3LRo0.js`).then(e=>e.createServer({...this.config,schemaImports:v})),__vite__mapDeps([0,1,2,3,4]),import.meta.url),_);#t=async e=>this.config.server?fetch(this.config.server,e):(await this.#e()).fetch(`http://localhost/graphql`,e);fetch=async(e,t)=>{let n=e.match(/query (\w+)/)?.[1],r=await this.#t({method:`POST`,body:JSON.stringify({query:e,variables:t,operationName:n}),headers:{"Content-Type":`application/json`}});if(!r.ok)throw Error(`Network response was not ok`);let i=await r.json();return y(i),i.data}},b=e(n(),1),x=p(),S=(0,b.createContext)(void 0),te=({children:e,client:t})=>(0,x.jsx)(S.Provider,{value:t,children:e}),C=(e,t,...[n])=>({queryFn:()=>e.fetch(t,n),queryKey:[t.toString().replace(/\s+/g,` `).trim(),n]}),w=(e,...[t])=>{let n=(0,b.use)(S);if(n===void 0)throw Error(`useGraphQL must be used within a GraphQLProvider`);return C(n,e,...t===void 0?[]:[t])},T=class extends String{__apiType;value;__meta__;constructor(e,t){super(e),this.value=e,this.__meta__=t}toString(){return this.value}},E=new T(`
    fragment OperationsFragment on OperationItem {
  slug
  summary
  method
  description
  operationId
  contentTypes
  path
  deprecated
  extensions
  servers {
    url
    name
    description
    variables {
      name
      default
      enum
      description
    }
  }
  parameters {
    name
    in
    description
    required
    schema
    style
    explode
    allowReserved
    examples {
      name
      description
      externalValue
      value
      summary
    }
  }
  security {
    schemes {
      scopes
      scheme {
        name
        type
        description
        in
        paramName
        scheme
        bearerFormat
        openIdConnectUrl
        flows {
          implicit {
            authorizationUrl
            scopes {
              name
              description
            }
          }
          password {
            tokenUrl
            scopes {
              name
              description
            }
          }
          clientCredentials {
            tokenUrl
            scopes {
              name
              description
            }
          }
          authorizationCode {
            authorizationUrl
            tokenUrl
            scopes {
              name
              description
            }
          }
        }
      }
    }
  }
  requestBody {
    content {
      mediaType
      encoding {
        name
      }
      examples {
        name
        description
        externalValue
        value
        summary
      }
      schema
    }
    description
    required
  }
  responses {
    statusCode
    links
    description
    content {
      examples {
        name
        description
        externalValue
        value
        summary
      }
      mediaType
      encoding {
        name
      }
      schema
    }
  }
}
    `,{fragmentName:`OperationsFragment`}),D=new T(`
    query ServersQuery($input: JSON!, $type: SchemaType!) {
  schema(input: $input, type: $type) {
    url
    servers {
      url
      name
      description
      variables {
        name
        default
        enum
        description
      }
    }
  }
}
    `),O=new T(`
    query GetMcpCatalog($input: JSON!, $type: SchemaType!) {
  schema(input: $input, type: $type) {
    title
    description
    tags {
      name
      slug
      operations {
        slug
        summary
        description
        operationId
        path
        extensions
        servers {
          url
          variables {
            name
            default
            enum
          }
        }
      }
    }
  }
}
    `),k=new T(`
    query OperationsForTag($input: JSON!, $type: SchemaType!, $tag: String, $untagged: Boolean) {
  schema(input: $input, type: $type) {
    servers {
      url
      name
      description
      variables {
        name
        default
        enum
        description
      }
    }
    description
    summary
    title
    url
    version
    tag(slug: $tag, untagged: $untagged) {
      name
      description
      operations {
        slug
        ...OperationsFragment
      }
      extensions
      next {
        name
        slug
        extensions
      }
      prev {
        name
        slug
        extensions
      }
    }
  }
}
    fragment OperationsFragment on OperationItem {
  slug
  summary
  method
  description
  operationId
  contentTypes
  path
  deprecated
  extensions
  servers {
    url
    name
    description
    variables {
      name
      default
      enum
      description
    }
  }
  parameters {
    name
    in
    description
    required
    schema
    style
    explode
    allowReserved
    examples {
      name
      description
      externalValue
      value
      summary
    }
  }
  security {
    schemes {
      scopes
      scheme {
        name
        type
        description
        in
        paramName
        scheme
        bearerFormat
        openIdConnectUrl
        flows {
          implicit {
            authorizationUrl
            scopes {
              name
              description
            }
          }
          password {
            tokenUrl
            scopes {
              name
              description
            }
          }
          clientCredentials {
            tokenUrl
            scopes {
              name
              description
            }
          }
          authorizationCode {
            authorizationUrl
            tokenUrl
            scopes {
              name
              description
            }
          }
        }
      }
    }
  }
  requestBody {
    content {
      mediaType
      encoding {
        name
      }
      examples {
        name
        description
        externalValue
        value
        summary
      }
      schema
    }
    description
    required
  }
  responses {
    statusCode
    links
    description
    content {
      examples {
        name
        description
        externalValue
        value
        summary
      }
      mediaType
      encoding {
        name
      }
      schema
    }
  }
}`),A=new T(`
    query SchemaInfo($input: JSON!, $type: SchemaType!) {
  schema(input: $input, type: $type) {
    servers {
      url
      description
    }
    license {
      name
      url
      identifier
    }
    termsOfService
    externalDocs {
      description
      url
    }
    contact {
      name
      url
      email
    }
    description
    summary
    title
    url
    version
    tags {
      name
      description
      extensions
    }
    components {
      securitySchemes {
        name
        type
        description
        in
        paramName
        scheme
        bearerFormat
        openIdConnectUrl
        flows {
          implicit {
            authorizationUrl
            scopes {
              name
              description
            }
          }
          password {
            tokenUrl
            scopes {
              name
              description
            }
          }
          clientCredentials {
            tokenUrl
            scopes {
              name
              description
            }
          }
          authorizationCode {
            authorizationUrl
            tokenUrl
            scopes {
              name
              description
            }
          }
        }
      }
    }
    webhooks {
      name
      method
      summary
      description
    }
  }
}
    `),j=new T(`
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
    `),M=new T(`
    query getServerQuery($input: JSON!, $type: SchemaType!) {
  schema(input: $input, type: $type) {
    url
    servers {
      url
      name
      description
      variables {
        name
        default
        enum
        description
      }
    }
  }
}
    `),N=new T(`
    query GetNavigationOperations($input: JSON!, $type: SchemaType!) {
  schema(input: $input, type: $type) {
    extensions
    description
    tags {
      slug
      name
      extensions
      operations {
        summary
        slug
        method
        operationId
        path
        isMcpServer
      }
    }
    components {
      schemas {
        __typename
      }
    }
  }
}
    `),P=new T(`
    query SchemaWarmup($input: JSON!, $type: SchemaType!) {
  schema(input: $input, type: $type) {
    openapi
  }
}
    `),F=({tagCategories:e,tagGroups:t,expandAllTags:n})=>{let r=new Set,i=t.flatMap(t=>{let i=e.get(t.name),a=i?.type===`category`?i:void 0;a&&r.add(t.name);let o=t.tags.flatMap(n=>{if(n===t.name)return[];let i=e.get(n);return i?(r.add(n),i):[]});return!a&&o.length===0?[]:{...a,type:`category`,label:a?.label??t.name,items:[...a?.items??[],...o],collapsible:a?.collapsible??!0,collapsed:a?.collapsed??!n}}),a=Array.from(e.entries()).filter(([e])=>!r.has(e)).map(([,e])=>e);return[...i,...a]},I={get:`green`,post:`blue`,put:`yellow`,delete:`red`,patch:`purple`,options:`gray`,head:`gray`},L=({label:e,path:t,operations:n,collapsible:r,collapsed:i})=>({type:`category`,label:e,link:{type:`doc`,path:t,file:t,label:e},collapsible:r,collapsed:i,items:n.map(e=>({type:`link`,label:e.summary??e.path,to:`${t}#${e.slug}`,badge:e.isMcpServer?{label:`MCP`,color:`indigo`,invert:!0}:{label:e.method,color:I[e.method.toLowerCase()],invert:!0}}))}),R=(0,b.createContext)(void 0),z=R.Provider,B=()=>{let e=(0,b.useContext)(R);if(!e)throw Error(`useOasConfig must be used within a OasConfigProvider`);return e.config},V=e=>({path:e.routePath,async lazy(){let{OasProvider:t}=await f(async()=>{let{OasProvider:e}=await import(`./OasProvider-P-ZWGgF7.js`);return{OasProvider:e}},__vite__mapDeps([5,1,6,7,8,9,10,11]),import.meta.url);return{element:(0,x.jsx)(t,{basePath:e.basePath,version:e.version,client:e.client,config:e.config})}},children:e.routes}),H=({path:e,tag:t,untagged:n})=>({path:e,async lazy(){let{OperationList:e}=await f(async()=>{let{OperationList:e}=await import(`./OperationList-moxLHjuW.js`);return{OperationList:e}},__vite__mapDeps([12,1,8,6,9,10,11,13,14,15,16,17,18,19,20,21,7,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,4,62,63,64,65,66,67,2,3,68,69,70,71]),import.meta.url);return{element:(0,x.jsx)(e,{tag:t,untagged:n})}}}),U=({render:e,path:t})=>{let{type:n,input:r}=B(),{tag:a}=o(),c=l(),u=w(Q,{type:n,input:r}),{data:{schema:d}}=s(u),f=d.tags.at(0);return!a&&f?.slug?(0,x.jsx)(m,{to:{pathname:i(t,{tag:f.slug}),search:c.search}}):a&&d.tags.some(e=>e.slug===a)?e(a):null},W=({path:e})=>({path:e,async lazy(){let{OperationList:t}=await f(async()=>{let{OperationList:e}=await import(`./OperationList-moxLHjuW.js`);return{OperationList:e}},__vite__mapDeps([12,1,8,6,9,10,11,13,14,15,16,17,18,19,20,21,7,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,4,62,63,64,65,66,67,2,3,68,69,70,71]),import.meta.url);return{element:(0,x.jsx)(U,{path:e,render:e=>(0,x.jsx)(t,{tag:e})})}}}),G=({basePath:e,hasUntaggedOperations:t=!0})=>[...t?[H({path:c(e,$),untagged:!0})]:[],{path:c(e,`~schemas`),lazy:async()=>{let{SchemaList:e}=await f(async()=>{let{SchemaList:e}=await import(`./SchemaList-xirEl2WM.js`);return{SchemaList:e}},__vite__mapDeps([72,8,1,6,9,10,11,13,14,15,16,17,18,19,20,21,49,45,22,23,73,74,34,7,63,50,75,42,76,4,67,33,35,36,37,38,39,2,65,56,62,66,24,25,26,27,28,29,30,31,32,3]),import.meta.url);return{element:(0,x.jsx)(e,{})}}}],K=({versionPath:e,tagPages:t,hasUntaggedOperations:n=!0,showInfoPage:i})=>{let a=t.at(0)??(n?`~endpoints`:void 0),o=a?c(e,a):void 0;return[i===!1?o?{index:!0,loader:()=>r(o)}:H({path:e}):{index:!0,path:e,lazy:async()=>{let{SchemaInfo:e}=await f(async()=>{let{SchemaInfo:e}=await import(`./SchemaInfo-8h7e5BUg.js`);return{SchemaInfo:e}},__vite__mapDeps([77,8,1,6,9,10,11,13,14,15,16,17,18,19,20,21,62,53,54,34,7,63,24,25,26,27,28,29,30,31,22,23,32,78,33,35,36,37,38,39,57,66,43,2,71]),import.meta.url);return{element:(0,x.jsx)(e,{showInfoPage:i,redirectTo:o})}}},...t.map(t=>H({path:c(e,t),tag:t})),...G({basePath:e,hasUntaggedOperations:n})]},q=e=>e.type===`raw`||!Array.isArray(e.input)?{versions:[],versionMap:{}}:{versions:e.input.map(e=>e.path),versionMap:Object.fromEntries(e.input.map(e=>[e.path,{label:e.label??e.path,downloadUrl:e.downloadUrl,tagPages:e.tagPages}]))},J=(e,t)=>!t||e.tagPages&&!e.tagPages.includes(t)?e.path:c(e.path,t),Y=({basePath:e,config:t,client:n})=>{if(t.documentType===`mcp-catalog`)return[V({basePath:e,routePath:e,routes:[{index:!0,async lazy(){let{McpCatalog:e}=await f(async()=>{let{McpCatalog:e}=await import(`./McpCatalog-CX-_rDWs.js`);return{McpCatalog:e}},__vite__mapDeps([79,1,8,6,9,10,11,13,14,15,16,17,18,19,20,21,42,34,7,24,25,26,27,28,29,30,31,22,23,32,33,35,36,37,38,39,52,46,47,62,57,76,68,69,54,67,60,61,4]),import.meta.url);return{element:(0,x.jsx)(e,{})}}}],client:n,config:t})];let r=t.tagPages,{versions:i}=q(t),a=Array.isArray(t.input)?t.input:void 0;return(i.length>1?[void 0,...i]:[void 0]).map(i=>{let o=c(e,i),s=i?a?.find(e=>e.path===i):a?.[0],l=s?.hasUntaggedOperations??!0,u=s?.tagPages??r;return V({basePath:e,version:i,routePath:o,routes:u?K({versionPath:o,tagPages:u,hasUntaggedOperations:l,showInfoPage:t.options?.showInfoPage}):[W({path:`${o}/:tag?`}),...G({basePath:o,hasUntaggedOperations:l})],client:n,config:t})})},X=(e,t)=>e===!0||e!==!1&&t,Z=(0,b.lazy)(()=>f(()=>import(`./PlaygroundDialog-B8jvN2Zi.js`).then(e=>({default:e.PlaygroundDialog})),__vite__mapDeps([80,44,1,19,6,17,10,18,9,11,15,45,8,22,23,46,42,47,48,35,49,37,36,20,21,50,51,52,38,53,54,55,24,25,26,27,28,29,30,31,32,16,56,43,57,58,59,60,61,4]),import.meta.url)),ne=({server:e,method:t=`get`,url:n=`/`,children:r,...i})=>{if(!e)throw Error(`Server is required`);return(0,x.jsx)(b.Suspense,{children:(0,x.jsx)(Z,{url:n,method:t,server:e,...i,children:(0,x.jsx)(u,{className:`gap-2 items-center`,variant:`outline`,children:r??(0,x.jsxs)(x.Fragment,{children:[`Open in Playground`,(0,x.jsx)(g,{size:16,"aria-hidden":`true`})]})})})})},Q=N,$=`~endpoints`,re=e=>{let t=c(e.path),n=new ee(e);return{getHead:()=>{if(e.type===`url`&&!e.skipPreload)return(Array.isArray(e.input)?e.input.map(e=>e.input):[e.input]).map(e=>(0,x.jsx)(`link`,{href:e,rel:`preload`,as:`fetch`,crossOrigin:`anonymous`},e));if(e.server)return(0,x.jsx)(`link`,{rel:`preconnect`,href:e.server})},getMdxComponents:()=>({OpenPlaygroundButton:ne}),getNavigation:async(r,i)=>{if(e.documentType===`mcp-catalog`||!a({path:t,end:!1},r))return[];try{let{versions:o}=q(e),s=o.find(e=>a({path:c(t,e),end:!1},r)),l=s??o.at(0),{type:u}=e,d=Array.isArray(e.input)?e.input.find(e=>e.path===l)?.input??e.input[0]?.input:e.input,f=C(n,Q,{type:u,input:d}),p=await i.queryClient.ensureQueryData(f),m=F({tagCategories:new Map(p.schema.tags.filter(e=>e.name&&e.operations.length>0).map(n=>{if(!n.name)throw Error(`Tag ${n.slug} has no name`);let r=c(t,s,n.slug),i=n.extensions?.[`x-zudoku-collapsed`]??!e.options?.expandAllTags,a=n.extensions?.[`x-zudoku-collapsible`]??!0;return[n.name,L({label:n.extensions?.[`x-displayName`]??n.name,path:r,operations:n.operations,collapsed:i,collapsible:a})]})),tagGroups:p.schema.extensions?.[`x-tagGroups`]??[],expandAllTags:e.options?.expandAllTags});X(e.options?.showInfoPage,!!p.schema.description)&&m.unshift({type:`link`,to:c(t,s),label:`Information`});let h=p.schema.tags.find(e=>!e.name)?.operations;return h&&h.length>0&&m.push(L({label:m.length===0?`Endpoints`:`Other endpoints`,path:c(t,s,$),operations:h,collapsed:!e.options?.expandAllTags})),p.schema.components?.schemas?.length&&m.push({type:`link`,label:`Schemas`,to:c(t,s,`~schemas`)}),m}catch{return[]}},getRoutes:()=>Y({basePath:t,config:e,client:n})}};export{w as _,q as a,O as c,M as d,k as f,D as g,P as h,J as i,N as l,A as m,re as n,z as o,E as p,X as r,B as s,$ as t,j as u,te as v};
//# sourceMappingURL=openapi-BnPCWJsw.js.map