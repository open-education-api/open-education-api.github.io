import{t as e}from"./useQuery-C80RmBxz.js";import{_ as t,s as n}from"./openapi-DSRHJntV.js";import{t as r}from"./gql-03u1lJwz.js";var i=r(`
  query SchemaWarmup($input: JSON!, $type: SchemaType!) {
    schema(input: $input, type: $type) {
      openapi
    }
  }
`),a=()=>{let{input:r,type:a}=n(),o=t(i,{input:r,type:a});e({...o,enabled:typeof window<`u`,notifyOnChangeProps:[]})};export{a as t};
//# sourceMappingURL=useWarmupSchema-Ct1FrIQl.js.map