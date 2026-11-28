import { randomUUID } from 'node:crypto';
import { env } from '../../../lib/database';
import { storeOwner } from '../../../lib/admin-auth';
export const runtime='nodejs';
export const dynamic='force-dynamic';
const json=(data:unknown,status=200)=>Response.json(data,{status,headers:{'Cache-Control':'no-store'}});
export async function POST(request:Request){
  let owner:string|null; try{owner=await storeOwner(request);}catch{return json({error:'Não foi possível verificar o acesso.'},503);} if(!owner)return json({error:'Entre com sua conta para enviar fotos.'},401);
  if(request.headers.get('origin')!==new URL(request.url).origin)return json({error:'Origem inválida.'},403);
  let form:FormData; try{form=await request.formData();}catch{return json({error:'Arquivo inválido.'},400);}
  const file=form.get('file'); if(!(file instanceof File))return json({error:'Selecione uma imagem.'},400);
  if(!['image/webp','image/jpeg','image/png'].includes(file.type))return json({error:'Use uma imagem JPG, PNG ou WebP.'},415);
  if(file.size>350*1024)return json({error:'A imagem otimizada deve ter no máximo 350 KB.'},413);
  try{const id=randomUUID(),data=Buffer.from(await file.arrayBuffer()).toString('base64'); await env.DB!.prepare('INSERT INTO image_assets (id,store_id,mime,data,created_at) VALUES (?,?,?,?,?)').bind(id,owner,file.type,data,Date.now()).run(); return json({url:'/api/images/'+id});}catch{return json({error:'Não foi possível salvar a foto. Tente uma imagem menor.'},503);}
}
