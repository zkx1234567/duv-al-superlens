const fs=require('fs'),path=require('path'),sharp=require('C:/Users/sefaf/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/sharp');
const d=path.resolve('outputs/DUV_MetaSuperlens/paper_latex_origin/qa/english/supplement');
(async()=>{const files=fs.readdirSync(d).filter(x=>/^page-\d+\.png$/.test(x)).sort();for(let i=0;i<files.length;i+=6){let layers=[];for(let j=0;j<6&&i+j<files.length;j++)layers.push({input:await sharp(path.join(d,files[i+j])).resize(400,566,{fit:'contain',background:'white'}).png().toBuffer(),left:j%3*400,top:Math.floor(j/3)*566});await sharp({create:{width:1200,height:1132,channels:3,background:'white'}}).composite(layers).png().toFile(path.join(d,'sheet-'+(i/6+1)+'.png'));}})();

