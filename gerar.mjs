// Gera os arquivos estaticos do addon (rodar: node gerar.mjs)
import fs from 'node:fs'; import path from 'node:path';
const BASE='https://andrelsjunior.github.io/legendas-ptbr-anime';
const SHOWS={tt33058180:{dir:'bureaucrat',nome:'Bureaucrat to Villainess'},tt33349897:{dir:'crush',nome:'Crush at Work'},tt39443868:{dir:'kirio',nome:'Kirio Fan Club'},tt3481364:{dir:'friends',nome:'Isshuukan Friends'},tt3592708:{dir:'ao',nome:'Ao Haru Ride'},tt35995358:{dir:'april',nome:'April Showers Bring May Flowers'},"tvdb:468580":{dir:'heika',nome:'Forget That Night, Your Majesty'}};
const manifest={id:'github.andrelsjunior.legendas-ptbr-anime',version:'1.0.0',name:'Legendas PT-BR Anime (IA)',description:'Legendas pt-BR traduzidas por IA: Bureaucrat to Villainess, Crush at Work, Kirio Fan Club, Isshuukan Friends, Ao Haru Ride, April Showers e Forget That Night Your Majesty. Qualidade nao profissional.',resources:['subtitles'],types:['series','anime'],idPrefixes:['tt','tvdb'],catalogs:[]};
fs.writeFileSync('manifest.json',JSON.stringify(manifest));
for(const t of ['series','anime']){
  for(const [tt,s] of Object.entries(SHOWS)){
    for(let ep=1;ep<=13;ep++){
      const f=`S01E${String(ep).padStart(2,'0')}.pt-BR.srt`;
      if(!fs.existsSync(path.join('srt',s.dir,f))) continue;
      const d=path.join('subtitles',t); fs.mkdirSync(d,{recursive:true});
      fs.writeFileSync(path.join(d,`${tt}:1:${ep}.json`),JSON.stringify({subtitles:[{id:`ptbr-${s.dir}-${ep}`,url:`${BASE}/srt/${s.dir}/${f}`,lang:'por'}]}));
    }
  }
}
console.log('ok');
