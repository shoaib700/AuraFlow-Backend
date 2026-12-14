import {timingSafeEqual,createHash} from 'node:crypto';
export function equal(a,b){
 if(typeof a!=='string'||typeof b!=='string'||!a||!b)return false;
 const hash=x=>createHash('sha256').update(x).digest();
 return timingSafeEqual(hash(a),hash(b));
}
export function requireAdmin(req,res,next){
 const token=process.env.ADMIN_LOGIN_TOKEN;
 if(!token||token.length<32||!equal(req.get('authorization'),'Bearer '+token))return res.status(401).json({error:'Unauthorized'});
 next();
}
