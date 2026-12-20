// Independent origins may be configured per deployment. Local builds never ship loopback links.
function origin(raw:string | undefined, fallback:string){
 const u=new URL(raw||fallback)
 if(u.protocol!=='https:' && !(u.protocol==='http:' && ['localhost','127.0.0.1'].includes(u.hostname)))throw Error('Invalid department URL')
 return u.origin
}
export const careerOrigin=origin(import.meta.env.PUBLIC_RESUME_URL,'https://resumesite.murillomartinezmichael.workers.dev')
export const careerResume=careerOrigin+'/resume/'
