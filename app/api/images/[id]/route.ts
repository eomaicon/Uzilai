import { env } from '../../../../lib/database';
import { storeOwner } from '../../../../lib/admin-auth';
export const runtime='nodejs';
export const dynamic='force-dynamic';
export async function GET(request:Request,{params}:{params:Promise<{id:string}>}){
  let owner:string|null; try{owner=await storeOwner(request);}catch{return new Response('Indisponível',{status:503});} if(!owner)return new Response('Não autorizado',{status:401});
  const {id}=await params; if(!/^[a-f0-9-]{36}$/.test(id))return new Response('Não encontrado',{status:404});
  try{const row=await env.DB!.prepare('SELECT mime,data FROM image_assets WHERE id = ? AND store_id = ?').bind(id,owner).first<{mime:string;data:string}>(); if(!row)return new Response('Não encontrado',{status:404}); return new Response(Buffer.from(row.data,'base64'),{headers:{'Content-Type':row.mime,'Cache-Control':'private, max-age=3600','X-Content-Type-Options':'nosniff'}});}catch{return new Response('Indisponível',{status:503});}
}
